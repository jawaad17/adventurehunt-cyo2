//define the main cyo map here
import { useAppUtils } from '@/hooks/app-utils';
import { useSsrSync } from '@/hooks/ssr-sync';
import { waitFor, viewport } from '@/hooks/helpers'
import { useDebounceFn } from '@vueuse/core'
import { nanoid } from 'nanoid'
import { useHunt } from '@/stores/hunt';
import { watch } from 'vue';
import { useCyoMapStore } from '@/stores/cyomap';
import { createPinia } from 'pinia';
const ssrSyncData = useSsrSync().$data;
const pinia = (import.meta.env.SSR) ? createPinia() : null;
let mainMap = null;

const { $ax } = useAppUtils();

class MapCreate {
  constructor () {
    this.store = useCyoMapStore(pinia);
    this.stopmarkers = [];
    this.suggestmarkers = [];
    this.stoplines = [];
    this.directionPathRenders = [];
    this.directionlines = [];
    this.stoplineColor = '#ccc'; //'#4986E7';
    this.directionlineColor = '#4986E7';
    this.directionData = {};
  }

  async initMap (mapEl, props, gmap) {
    console.log('mapEl', mapEl)
    const v = viewport()
    mapEl.style.height = (v.height - 112) + 'px';
    waitFor(10)
    this.gmap = gmap;
    this.gev = gmap.event;
    this.directionTravelMode = this.gmap.TravelMode.DRIVING; //DRIVING
    this.stopPolyline = new gmap.Polyline({strokeColor: this.stoplineColor });
    this.stopInfoWindow = new gmap.InfoWindow({
      content: '<p></p>',
    });
    this.suggestInfoWindow = new gmap.InfoWindow({
      content: '<p></p>',
    });

    mainMap = new window.google.maps.Map(mapEl, {
      mapTypeId: props.mapType || "hybrid",
      zoom: 10, 
      disableDefaultUI: props.disableUI || false,
      mapTypeControl: true,
      mapTypeControlOptions: {
        style: google.maps.MapTypeControlStyle.HORIZONTAL_BAR,
        position: google.maps.ControlPosition.TOP_CENTER,
      },
      //center: center
    });
    this.showSuggestion = false;
    this.huntStore = useHunt();
    this.currentHunt = this.huntStore.$state.currentHunt;

    this.huntStatus = this.currentHunt?.hunt?.my_status;
    //console.log('>>', this.currentHunt.hunt, this.huntStore.$state)
    var zip = this.currentHunt.hunt?.cyo_location;
    
    if (!zip && this.huntStore.$state.wizard?.info) {
      zip = this.huntStore.$state.wizard?.info?.cyo_location;
    }

    this.map = mainMap;
    this.map.controls[google.maps.ControlPosition.TOP_LEFT].push(document.getElementById('map-suggest'));
    this.map.controls[google.maps.ControlPosition.TOP_RIGHT].push(document.getElementById('map-fit'));

    var center;
    if (zip) {
      try {
        center = await this.getCenterViaZip(zip);
      } catch (e) {
        console.log('zip location not available for google maps', zip);
        center = await this.getCenterViaBrowser();
        if (!center) {
          console.log('no location via browser too, going to default');
          center = await this.getCenterViaZip('90210');
        }
      }
    }

    //commented due to new Violation error; map will not show
    //if (!center) center = await this.getCenterViaBrowser();
    //console.log({zip, center, r: await this.getCenterViaBrowser()})
    
    //console.log('@@@@@', {center})
    if (center) this.map.setCenter(center);

    this.initMapEvent();

    const input = document.getElementById("search-box");
    this.searchBox = new this.gmap.places.SearchBox(input);
    this.searchEl = input;
    this.initSearchBoxEvents();
    this.initRouteWatcher()

    this.initExistingRoutes()

    setTimeout(() => {
      this.toggleSuggestions(null, true);
    }, 1500)

  }

  initExistingRoutes () {
    var pos;
    const exist = this.huntStore.currentHunt.hunt?.wizard;
    const { stops } = exist;
    if (stops && stops.length > 0) {
      console.log('~> init existing routes from api')
      const total = stops.length;
      stops.forEach((route) => {
        pos = route.position;
        //console.log('~> init sync route', route)
        this.addStopMarker(pos, route, {init: true, total});
      })
      this.initialRouteSyncing = new Date().getTime();
      this.setMapBounds(true);
    }
  }

  /*fitBounds() {
    var bounds = new google.maps.LatLngBounds();
    if (markers.length>0) { 
        for (var i = 0; i < markers.length; i++) {
           bounds.extend(markers[i].getPosition());
          }    
          this.gmap.fitBounds(bounds);
      }
  }*/



  async initRouteWatcher () {
    //use this to set this.store.$state.setupStopsOk 
    var self = this;
    await waitFor(60);
    watch(this.store.$state.routes, useDebounceFn((curr, old) => {
      var now = new Date().getTime();
      var diff = (now - self.initialRouteSyncing) / 1000;
      const sync = true; //(diff > 10) ? true : false;

      if (sync) {
        var rGood = self.store.reviewRoutes();
        self.store.$state.setupStopsOk = rGood;
        this.huntStore.wsave_stopsKv(this.store.$state.routes);
        this.huntStore.syncWizard('mapSync');
        //console.log('watch', rGood, self.store.$state.setupStopsOk, self.store.$state.routes)
      } else {
        console.log('~> Could be initial route sync, will not watch')
      }

    }, 500))
  }

  initSearchBoxEvents () {
    //set searching only on the bounds of the current view of the map
    this.searchBox.setBounds(this.map.getBounds());
    this.map.addListener("bounds_changed", () => {
      this.searchBox.setBounds(this.map.getBounds());
    });
  
    var smarkers = [];
    this.searchBox.addListener("places_changed", () => {
        const places = this.searchBox.getPlaces();
        //console.log('places', places)
        if (places.length == 0) {
          return;
        }

        // Clear out the old markers.
        smarkers.forEach((marker) => {
          smarkers.setMap(null);
        });
        smarkers = [];
        // For each place, get the icon, name and location.
        const bounds = new this.gmap.LatLngBounds();
        const loc = places[0].geometry.location;
        const pos = {lat: loc.lat(), lng: loc.lng()};
        //this.addStopMarker(pos, true);
        this.searchEl.value = '';
        this.map.setCenter(loc);
        this.setSearchBounds(loc, places[0].name || null);
        /*
        places.forEach((place) => {
          if (!place.geometry || !place.geometry.location) {
            console.log("Returned place contains no geometry");
            return;
          }
          

          if (place.geometry.viewport) {
            // Only geocodes have viewport.
            bounds.union(place.geometry.viewport);
          } else {
            bounds.extend(place.geometry.location);
          }
        });
        */
        //this.map.fitBounds(bounds);
      });

  }

  async getCenterViaZip(zip) {
    //console.log({'xxxxxxx': zip})
    var this_ = this;
    return new Promise((ok, err) => {
      try {
        var geocoder = new this.gmap.Geocoder();
        geocoder.geocode({
          componentRestrictions: { 
            country: 'US', 
            postalCode: zip
          } 
        }, function(results, status) {
          //console.log({'xxxxresultsxxx': results})
          if (results == null) {
            return err( new Error('no location found from the given zipcode.'));
          }
          if (status == this_.gmap.GeocoderStatus.OK) {
            if (results[0]) {
              //console.log('zip is', results[0]);
              //address = results[0].formatted_address;
              //marker.address = address;
              //this_.store.$state.routes[marker.id].address = address;
              var loc = results[0].geometry.location;
              const center = {
                lat: loc.lat(),
                lng: loc.lng()
              };
              ok(center)
            } else {
              err( new Error('no location found from the given zipcode.'))
            }
          }
        });
      
      } catch (e) {
        err(e)
        console.log(e);
      }
      
    });
    
  }

  async getCenterViaBrowser() {
    //console.log('@getCenterViaBrowser');
    return new Promise((ok, err) => {
      try {
        
       navigator.geolocation.getCurrentPosition(position => {
          //console.log('@getCenterViaBrowser css', position);
          var center = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          //console.log('@getCenterViaBrowser c', center);
          ok(center);
        }, function positionDenied() {
          ok(false)
        });
        //console.log('>@getCenterViaBrowser', center);
      } catch (e) {
        console.log('getCenterViaBrowser', e);
        err(e)
      }
      
    });
    
  }

  async initMapEvent () {
    this.mapClickListener = this.gev.addListener(this.map, 'click', (event) => {
      this.placeStopMarker(event);
    });
    this.mapDragEndListener = this.gev.addListener(this.map, 'dragend', (event) => {
      if (this.showSuggestion) {
        this.showSuggestionMarkers()
        this.resetSuggestionMarkers()
      }
    });
    this.initMapRelatedListeners();
  }

  placeStopMarker (event) {
    const pos = {lat: event.latLng.lat(), lng: event.latLng.lng()};
    this.addStopMarker(pos);
  }

  addSuggestionMarker(id) {
    var i, m, suggest;

    for(i=0; i < this.suggestmarkers.length; i++) {
      m = this.suggestmarkers[i];
      if (m.id == id) {
        suggest = m;
        break;
      }
    }
    const {lat, lng, clue, title, position, address} = suggest;
    const routeData = {clue, title, address};
    this.addStopMarker(position, routeData);
    if (suggest.suggestInfoBox) {
      suggest.suggestInfoBox.close()
    }
  }

  addStopMarker(pos, routeData, initInfo) {
    //console.log('addStopMarker', pos, routeData)
    const ctr = this.stopmarkers.length + 1;
    const id = 'm:' + nanoid(8);
    var drg = true;
    if ($cyoMapLib.huntStatus == 'steps_completed') drg = false;
    var stop = {
      id,
      position: pos,
      ctr: ctr,
      index: ctr - 1,
      label: `${ctr}`,
      map: this.map,
      clickable: true,
      draggable: drg,
      address: '',
      meta: {},
    };
    var route = {id, ctr, location: pos, address: '', clue: null, challenges: [], nochallenge: null};
    if (routeData != undefined) {
      var r = {};
      if (routeData.clue) r.clue = routeData.clue;
      if (routeData.challenges) r.challenges = routeData.challenges;
      if (routeData.nochallenge) r.nochallenge = routeData.nochallenge;
      if (routeData.address) r.address = routeData.address;
      route = {...route, ...r};
    }

    var marker = new this.gmap.Marker(stop);
    this.store.$state.routes[id] = route;
    this.setCurrent(marker);
    if (route.address == '') {
      console.log('~~~~ no address ', route.id)
      this.setAddress(marker);
    } else {
      marker.address = route.address
    }
    this.stopmarkers.push(marker);
    this.stoplines.push(pos);
    this.addStopMarkerListener(marker);
    this.addStopLines();

    var ts = 200;
    var dir = true;
    if (initInfo && initInfo.init == true) {
      dir = false;
      ts = 500;
      var l = this.stopmarkers.length;
      if (l == initInfo.total) {
       dir = true;
      }
    }

    if (dir) {
      setTimeout(() => {
       // console.log('start paths')
        this.showPathDirection();
      }, ts)
    }

    setTimeout(() => {
      this.setMapBounds();
    
    }, 800)
    
    //console.log('getCurrentRoute', this.store.getCurrentRoute())
  }
  
  setMapBounds(nolimit) {
    //console.log('setMapBounds', this.stopmarkers)
    if (!nolimit && this.stopmarkers.length < 3) return;
    var p, loc;
    const bounds = new this.gmap.LatLngBounds()
    for (var i = 0; i < this.stopmarkers.length; i++) {
      loc = this.stopmarkers[i].position;
      //p = new this.gmap.LatLng(parseFloat(loc.lat), parseFloat(loc.lng));
      bounds.extend(loc)
    }
    //console.log('setMapBounds', bounds)
    this.map.fitBounds(bounds)

    if (this.stopmarkers.length == 1) this.map.setZoom(10);
  }

  setSearchBounds(loc, name) {
    
    const bounds = new this.gmap.LatLngBounds()
    //loc = this.stopmarkers[i].position;
    bounds.extend(loc)
    var sloc;
    for (var i = 0; i < this.stopmarkers.length; i++) {
      sloc = this.stopmarkers[i].position;
      bounds.extend(sloc)
    }
    //console.log('@@@@@@', this.stopmarkers, bounds)
    this.map.fitBounds(bounds)
    const stop = {
      
      position: loc,
      
      label: name || `Your new Search`,
      map: this.map,
      clickable: true,
      
      address: '',
      meta: {},
    };
    var searchMarker = new this.gmap.Marker(stop);

    const searchCircle = new this.gmap.Circle({
      strokeColor: "#FFB74D",
      strokeOpacity: 0.8,
      strokeWeight: 2,
      fillColor: "#FFECB3",
      fillOpacity: 0.35,
      map: this.map,
      center: loc,
      radius: 100,
    });

    setTimeout(() => {
      searchMarker.setMap(null);
      //searchCircle.setMap(null);
    }, 4000);
    this.gmap.event.addListener(searchCircle, 'click', () => {
      searchCircle.setMap(null);
    });
    //this.map.setCenter(loc);
    //this.map.setZoom(7);
    if (this.stopmarkers.length == 0) this.map.setZoom(14);
  }

  addStopLines () {
    this.stopPolyline.setPath(this.stoplines);
    this.stopPolyline.setMap(this.map);
  }

  addStopMarkerListener (marker) {
    marker.addListener('drag', (event) => this.stopMarkerDrag(event, marker));
    marker.addListener('dragend', (event) => this.stopMarkerDragEnd(event, marker));
    marker.addListener('click', (event) => this.stopMarkerClick(event, marker));
  }

  stopMarkerDrag (ev, marker) {
    //const pos = {lat: event.latLng.lat(), lng: event.latLng.lng()};
    //console.log(marker.position, marker.index);
    this.setCurrent(marker);
    this.setAddress(marker);
    this.stoplines[marker.index] = marker.position;
    this.stopPolyline.setPath(this.stoplines);
    this.store.$state.routes[marker.id].location = marker.position;
  }

  stopMarkerDragEnd (ev, marker) {
    this.setCurrent(marker);
    this.stopMarkerDrag(ev, marker);
    this.clearAllDirectionPath();
    setTimeout(() => {
      this.showPathDirection();
    }, 500)
    
  }

  stopMarkerClick (ev, marker) {
    this.setCurrent(marker);
    //console.log('stopMarkerClick', marker)
    if (marker.address == '' 
        && $cyoMapLib.store.$state.focusedRoute.address != ''
        && $cyoMapLib.store.$state.focusedRoute.id == marker.id) {
      
      marker.address = $cyoMapLib.store.$state.focusedRoute.address
    }
    if (marker.away && marker.away != '') {
      $cyoMapLib.store.$state.focusedRoute.away = marker.away
    }
    if (marker.away == undefined) marker.away = ''; 
    var removeBtn = `       <p class="bottom-action"><a href="javascript:;" onclick="$cyoMapLib.removeStopMarker(${marker.index})" class="btn btn-primary mini del"><i class="fas fa-trash"></i> remove</a></p>
    `;
    if ($cyoMapLib.huntStatus == 'steps_completed') {
      removeBtn = '';
    }
    var content = `
      <div class="stop-marker-box map-info-box" data-index="${marker.index}">
        <p><b>Stop ${marker.ctr}</b></p>
        <p>${marker.address}</p>
        <p>${marker.away}</p>
       </div>
      `;

    this.stopInfoWindow.setContent(content);

    this.stopInfoWindow.open({
      anchor: marker,
      map: this.map,
      shouldFocus: false,
    });

    
  }

  initMapRelatedListeners () {
    this.gev.addListener(this.stopInfoWindow, 'domready', (ev) => {
      const index = $$('.stop-marker-box')[0].getAttribute('data-index') * 1;

      const link = $$(`.stop-marker-box[data-index="${index}"] a.del`)[0];
      //console.log('infowin', index, link);
    });
  }

  removeStopMarker (index) {
    //console.log('remo', index);
    var marker = this.stopmarkers[index];
    this.stopmarkers[index].setMap(null);
    this.stopmarkers.splice(index, 1);
    this.redoStopLines();
    this.updateStopMarkersIndex();
    
    this.store.$state.routes[marker.id] = null;
    //this.store.removeRoute(marker.id);
    delete this.store.$state.routes[marker.id];
    //console.log('removeStopMarker', marker.id, this.store.$state.routes);
    
    if (this.store.$state.routes.length < 1) {
    //if (index < 1) {
      this.stopmarkers = [];
      this.store.$state.routes = {};
      this.huntStore.$state.focusedRoute = {};
      this.huntStore.wsave_stopsKv({reset: true, stops_cleared:true});
      this.huntStore.syncWizard('mapSync');
    } else {
      if(this.stopmarkers[index - 1]) {
        this.setCurrent(this.stopmarkers[index - 1]);
      } else {
        this.setCurrent(this.stopmarkers[this.stopmarkers.length - 1]);
      }
    }
    
    this.clearAllDirectionPath();
    setTimeout(() => {
      //this.showPathDirection();
    }, 500)
  }

  redoStopLines () {
    const locs = [];
    this.stopPolyline.setMap(null);
    this.stopPolyline = null;
    this.stopmarkers.forEach((m) => {
      locs.push(m.position);
    });
    this.stoplines = locs;
    //console.log('stops', this.stoplines, this.stopmarkers)
    setTimeout(() => {
      this.stopPolyline = new this.gmap.Polyline({strokeColor: this.stoplineColor });
      this.stopPolyline.setPath(this.stoplines);
      this.stopPolyline.setMap(this.map);
    }, 80)
  }
  
  updateStopMarkersIndex () {
    var l = this.stopmarkers.length, marker;
    for(let i = 0; i < l; i++) {
      this.stopmarkers[i].index = i;
      this.stopmarkers[i].ctr = i + 1;
      this.stopmarkers[i].label = (i + 1) + '';
      this.stopmarkers[i].setLabel((i + 1) + '');
      marker = this.stopmarkers[i];
      this.store.$state.routes[marker.id].ctr = i + 1;
    }
  }

  setAddress (marker) {

    var address, location = marker.position, this_ = this;
    
    var geocoder = new this.gmap.Geocoder();
    geocoder.geocode({
      'latLng': location
    }, function(results, status) {
      if (status == this_.gmap.GeocoderStatus.OK) {
        if (results[0]) {
          //console.log('address is', results[0].formatted_address);
          address = results[0].formatted_address;
          marker.address = address;
          this_.store.$state.routes[marker.id].address = address;
          
        }
      }
    });
  }

  addAddress (marker) {

    var address, location = marker.position, this_ = this;
    
    var geocoder = new this.gmap.Geocoder();
    geocoder.geocode({
      'latLng': location
    }, function(results, status) {
      if (status == this_.gmap.GeocoderStatus.OK) {
        if (results[0]) {
          //console.log('address is', results[0].formatted_address);
          address = results[0].formatted_address;
          marker.address = address;
        }
      }
    });
  }

  setCurrent (marker) {
    if (!marker) return;
    //console.log('this.setCurrent', marker.id, this.store.$state);
    //const store = useCyoMapStore();
    this.store.$state.current = marker.id;

    this.store.$state.focusedRoute = this.store.$state.routes[marker.id];

    this.store.$state.currentRoute = this.store.$state.routes[marker.id];
  }

  
  showDirectionPath (start, end, mStart, mEnd) {
    return;
    //console.log('show directions')
    const dopts = {
      suppressMarkers: true,
      preserveViewport: true,
      suppressInfoWindows: true,
      polylineOptions: {
        strokeColor: this.directionlineColor,
        strokeOpacity: 0.00001,
        strokeWeight: 0
      }
    };
    const directionsRenderer = new this.gmap.DirectionsRenderer(dopts);
    const directionsService = new this.gmap.DirectionsService();
    
    const k = `${mStart.id}_${mEnd.id}`;
    const startData = {id: mStart.id};
    const endData = {id: mEnd.id};
    

    this.directionlines.push(directionsRenderer);
    directionsService
      .route({
        origin: start,
        destination: end,
        travelMode: this.directionTravelMode,
      })
      .then((response) => {
        //alert('r')
        console.log('show directions resp', response)
        directionsRenderer.setDirections(response);
        directionsRenderer.setMap(this.map);
        this.directionData[k] = {data: response, start: startData, end: endData}
        mEnd.awayData = response.routes[0].legs[0];
        mEnd.away = mEnd.awayData.distance.text 
                    + ' away from Stop ' 
                    + (mEnd.ctr - 1) 
                    + ' (' + mEnd.awayData.duration.text + ' driving time)'
        if (mEnd.id == this.store.$state.focusedRoute.id) {
            this.store.$state.focusedRoute.away = mEnd.away;
            this.store.$state.focusedRoute.awayData = mEnd.awayData;
            
           }
      })
      .catch((e) =>console.log(e));

    return directionsRenderer;
  }

  showPathDirection() {
    setTimeout(() => {
      this.createPathDirection();
    }, 1200);
  }

  clearAllDirectionPath() {
    //console.log('clearAllDirectionPath', this.directionlines, this.directionPathRenders)
    for (var i=0; i < this.directionlines.length; i++) {
      this.directionlines[i].setMap(null);
    }
    this.directionlines = [];
  }
  createPathDirection () {
    console.log('no more direction path')
    return;
    console.log('~createPathDirection', this.stopmarkers.length)
    if (this.stopmarkers.length < 2) return;
    var dirPath, dir = null, s, e;
    this.clearAllDirectionPath();
    
    this.directionPathRenders = [];
    //directionPathRenders
    var s,e,l = this.stopmarkers.length;
    for(var i = 0; i < l; i++) {
      
      try {
        s = this.stopmarkers[i];
        e = this.stopmarkers[i+1];
        console.log('>>dir '+ l, i, {s, e})
        //console.log('dir '+ l, {s, e}, s.address, e.address)
        if (s.address && e.address) {
          console.log('>>>dir '+ l, {s, e})
          dir = this.showDirectionPath(s.address, e.address, s, e);
        }
        //dirPath = {dir, from: s.id, to: e.id};
        //this.directionPathRenders.push(dirPath)
      
      } catch (e) {
        //console.log(e)
      }

    }

  }

  async getSuggestions(pos, dist) {
    //console.log('getSuggestion', pos);
    if (!dist) dist = 30;
    const {lat, lng} = pos;
    var url = `my_hunt/nearby?lat=${lat}&lng=${lng}&distance=${dist}`;
    try {
      var d = await $ax.get(url);
      return d.data;
    } catch (e) {
      console.log(e)
    }
    
    //console.log('getSuggestion', d);
  }

  fitAllStops() {
    var bounds = new this.gmap.LatLngBounds();
    //console.log('fitAllStops', this.stopmarkers)
    var markers = this.stopmarkers;
    if (markers.length > 0) { 
        for (var i = 0; i < markers.length; i++) {
           bounds.extend(markers[i].getPosition());
          }    
          this.map.fitBounds(bounds);
      }
  }

  async toggleSuggestions(ev, show) {
    console.log('toggleSuggestions', show)
    if (ev) {
      console.log('toogleSuggestion', ev.target, ev)
      show = ev.target.checked;
    }

    this.showSuggestion = show; 
    

    if (show) {
      this.showSuggestionMarkers()
    } else {
      this.resetSuggestionMarkers()
    }
    
  }

  async showSuggestionMarkers () {
    var mapCenter = this.map.getCenter();
    //console.log({mapCenter})
    if (mapCenter) {
      const {lat, lng} = mapCenter;
    
      const pos = {
        lat: lat(),
        lng: lng()
      };
      const dist = getMapViewableRadius(this.map);
      //console.log('map center is ', pos, dist, this.suggestmarkers);
      var data = await this.getSuggestions(pos, dist);
      //console.log('toggleSuggestions', data)
      if (data.data && data.status == 'success') {
        this.makeSuggestionMarkers(data.data);
      }
    }
  
  }

  suggestionClick (ev, marker) {
    this.setCurrent(marker);
    this.addAddress(marker);
    marker.suggestInfoBox = this.suggestInfoWindow;
    if (!marker.title) marker.title = null;
    var content = `
      <div class="stop-suggest-box map-info-box">
        <p><b>Clue: ${marker.clue}</b><p>
        <p>${marker.title}</p>
        <p class="bottom-action">
          <a href="javascript:;" 
            onclick="$cyoMapLib.addSuggestionMarker(${marker.id})" class="btn btn-primary mini"><i class="fas fa-plus"></i> Add as Stop</a></p>
      </div>
      `;

    const suggestInfo = this.suggestInfoWindow.setContent(content);
    
    this.suggestInfoWindow.open({
      anchor: marker,
      map: this.map,
      shouldFocus: false,
    });

    /*this.gmap.event.addListener(this.suggestInfoWindow, 'domready', () => {
      console.log('sinfo loaded', marker, suggestInfo)
    });*/
    
  }
  addSuggestionMarkerListener (marker) {
   marker.addListener('click', (event) => this.suggestionClick(event, marker));
  }

  makeSuggestionMarkers (data) {
    this.resetSuggestionMarkers();
    
    //console.log('makeSuggestionMarkers', data)
  
    const suggs = []; var m, marker = getIcon('star-square', {
      fillColor: '#FF2E2E',
      fillOpacity: 2,
      strokeColor: '#333333',
      strokeWeight: 0,
      opacity: 0.8,
      size: new google.maps.Size(42, 42)
    });
    var i = 0;
    data.forEach((s) => {
      var pos = {lat: parseFloat(s.lat), lng: parseFloat(s.lng)};
      var d = {
        position: pos,
        title: s.title,
        clue: s.clue,
        id: s.id,
        rid: s.race_id,
        map: this.map,
        icon: marker,
        draggable: false,
        clickable: true,
        //label: s.title,
        _data: s
      };
      m = new window.google.maps.Marker(d);
      this.suggestmarkers.push(m)
      this.addSuggestionMarkerListener(m)
      //suggs.push(m);
      //console.log('makeSuggestionMarkers', m)
    });
  
    //mapStore.$state.suggestions = suggs;
  }
  
  resetSuggestionMarkers () {
    //const mapStore = useMap();
    if (this.suggestmarkers.length > 0) {
     // console.log('resetting')
      
      for (let i = 0; i < this.suggestmarkers.length; i++) {
        //if (markers[i].setMap) 
        
        this.suggestmarkers[i].setMap(null);
      }
  
      this.suggestmarkers = [];
      //console.log('resetting done')
    }
  }

  selectStop (stop, $ev) {
    //console.log(this.stopmarkers)
    if (stop != '') {
      var ii = parseInt(stop) - 1;
      this.gmap.event.trigger(this.stopmarkers[ii], 'click')
    }
    if ($ev) {
      setTimeout(() => {
        $ev.target.value = '';
      }, 2000)
    }
  }
}

function $$(r) {
  return document.querySelectorAll(r);
}

const MarkerIcons = {
  'star-square': 'M19,3A2,2 0 0,1 21,5V19C21,20.11 20.1,21 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3H19M15.58,17L14.63,12.92L17.79,10.19L13.62,9.83L12,6L10.38,9.84L6.21,10.2L9.37,12.93L8.42,17L12,14.84L15.58,17Z',
  'compass': 'M14.19,14.19L6,18L9.81,9.81L18,6M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,10.9A1.1,1.1 0 0,0 10.9,12A1.1,1.1 0 0,0 12,13.1A1.1,1.1 0 0,0 13.1,12A1.1,1.1 0 0,0 12,10.9Z',
  'star': "M 70.561 87.975 c -0.579 0 -1.161 -0.14 -1.698 -0.422 l -23.548 -12.38 c -0.197 -0.104 -0.432 -0.102 -0.629 -0.001 L 21.138 87.553 c -1.239 0.648 -2.71 0.542 -3.839 -0.279 c -1.13 -0.821 -1.685 -2.187 -1.449 -3.564 l 4.497 -26.219 c 0.038 -0.219 -0.035 -0.443 -0.195 -0.599 L 1.103 38.323 c -1.001 -0.975 -1.354 -2.407 -0.922 -3.736 c 0.432 -1.328 1.558 -2.279 2.941 -2.48 l 26.326 -3.826 c 0.221 -0.032 0.411 -0.17 0.51 -0.37 L 41.732 4.055 c 0.619 -1.253 1.87 -2.031 3.267 -2.031 c 1.397 0 2.65 0.778 3.268 2.031 l 0 0 l 11.773 23.856 c 0.099 0.2 0.29 0.339 0.51 0.37 l 26.326 3.826 c 1.383 0.201 2.51 1.151 2.942 2.48 s 0.078 2.76 -0.922 3.735 l -19.05 18.569 c -0.159 0.155 -0.232 0.38 -0.194 0.598 l 4.497 26.22 c 0.236 1.378 -0.32 2.744 -1.45 3.565 C 72.06 87.739 71.313 87.975 70.561 87.975 z",
  'flag': 'M34.7,73.3V48.4l34.6-10.1c0.7-0.2,1.2-0.8,1.2-1.5s-0.4-1.4-1-1.7L33.7,20.5c-0.5-0.2-1.1-0.2-1.6,0.2   c-0.5,0.3-0.7,0.8-0.7,1.4v51.2H34.7z',
	'pinmap': 'M0-48c-9.8 0-17.7 7.8-17.7 17.4 0 15.5 17.7 30.6 17.7 30.6s17.7-15.4 17.7-30.6c0-9.6-7.9-17.4-17.7-17.4z',
	'pinsquare': 'M22-48h-44v43h16l6 5 6-5h16z',
	'shield': 'M18.8-31.8c.3-3.4 1.3-6.6 3.2-9.5l-7-6.7c-2.2 1.8-4.8 2.8-7.6 3-2.6.2-5.1-.2-7.5-1.4-2.4 1.1-4.9 1.6-7.5 1.4-2.7-.2-5.1-1.1-7.3-2.7l-7.1 6.7c1.7 2.9 2.7 6 2.9 9.2.1 1.5-.3 3.5-1.3 6.1-.5 1.5-.9 2.7-1.2 3.8-.2 1-.4 1.9-.5 2.5 0 2.8.8 5.3 2.5 7.5 1.3 1.6 3.5 3.4 6.5 5.4 3.3 1.6 5.8 2.6 7.6 3.1.5.2 1 .4 1.5.7l1.5.6c1.2.7 2 1.4 2.4 2.1.5-.8 1.3-1.5 2.4-2.1.7-.3 1.3-.5 1.9-.8.5-.2.9-.4 1.1-.5.4-.1.9-.3 1.5-.6.6-.2 1.3-.5 2.2-.8 1.7-.6 3-1.1 3.8-1.6 2.9-2 5.1-3.8 6.4-5.3 1.7-2.2 2.6-4.8 2.5-7.6-.1-1.3-.7-3.3-1.7-6.1-.9-2.8-1.3-4.9-1.2-6.4z',
	'route': 'M24-28.3c-.2-13.3-7.9-18.5-8.3-18.7l-1.2-.8-1.2.8c-2 1.4-4.1 2-6.1 2-3.4 0-5.8-1.9-5.9-1.9l-1.3-1.1-1.3 1.1c-.1.1-2.5 1.9-5.9 1.9-2.1 0-4.1-.7-6.1-2l-1.2-.8-1.2.8c-.8.6-8 5.9-8.2 18.7-.2 1.1 2.9 22.2 23.9 28.3 22.9-6.7 24.1-26.9 24-28.3z',
	'square': 'M-24-48h48v48h-48z',
	'square_rounded': 'M24-8c0 4.4-3.6 8-8 8h-32c-4.4 0-8-3.6-8-8v-32c0-4.4 3.6-8 8-8h32c4.4 0 8 3.6 8 8v32z',
	'pinf': "M27.648-41.399q0-3.816-2.7-6.516t-6.516-2.7-6.516 2.7-2.7 6.516 2.7 6.516 6.516 2.7 6.516-2.7 2.7-6.516zm9.216 0q0 3.924-1.188 6.444l-13.104 27.864q-.576 1.188-1.71 1.872t-2.43.684-2.43-.684-1.674-1.872l-13.14-27.864q-1.188-2.52-1.188-6.444 0-7.632 5.4-13.032t13.032-5.4 13.032 5.4 5.4 13.032z"
};


function getMapViewableRadius (map) {
  // http://stackoverflow.com/questions/3525670/radius-of-viewable-region-in-google-maps-v3
  // Get Gmap radius / proximity start
  // First, determine the map bounds
  var bounds = map.getBounds();

  // Then the points
  var swPoint = bounds.getSouthWest();
  var nePoint = bounds.getNorthEast();

  // Now, each individual coordinate
  var swLat = swPoint.lat();
  var swLng = swPoint.lng();
  var neLat = nePoint.lat();
  var neLng = nePoint.lng();

  var proximitymeter = google.maps.geometry.spherical.computeDistanceBetween(swPoint, nePoint);
  var proximitymiles = proximitymeter * 0.000621371192;
  //proxmity = proximitymiles;
  //console.log("Proxmity " + proximitymiles + " miles");
  return proximitymiles;
}

function getIcon (k, obj) {
  if (!obj) obj = {}; 
  return {...{
    path: MarkerIcons[k],
    fillColor: '#cd4b5b',
    fillOpacity: 1,
    strokeColor: '#000',
    strokeWeight: 3,
    size: new google.maps.Size(21, 30),
    scaledSize: new google.maps.Size(21, 30),
    labelOrigin: new google.maps.Point(0,-30),
    anchor: new google.maps.Point(0,0),
  }, ...obj};
}



export const cyoMapLib = new MapCreate();