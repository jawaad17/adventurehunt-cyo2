import { useHunt } from '@/stores/hunt';
import { doFetch, $ax } from '@/hooks/utils';
import { defineStore } from 'pinia'
import { waitFor } from '@/hooks/helpers'
import { useDebounceFn } from '@vueuse/core'
import mitt from 'mitt'

export const pubsub = mitt();

export default {
  
}

/*
export const useMap = defineStore('map', {
  // other options...
  state() {
    return {
      map_center: {},
      map: null,
      poly: null,
      markers: [],
      paths: [],
      stops: [],
      stopsRemapped: false,
      resetMapBounds: false,
      hasSuggestions: false,
      suggestions: []
    }
  },
  getters: {
    totalStops (state) {
      return state.stops.length;
    } 
  },
  actions: {
    addStop(stop) {
      stop.ctr = stop.meta.index + 1
      this.stops.push(stop)
    },
    updateStop(meta, stopData) {

      var k;
      for(var i=0; i< this.stops.length; i++) {
        if (this.stops[i].meta.index == meta.index) {
          if(stopData.position) this.stops[i].meta.position = stopData.position;
          if (stopData) {
            for (k in stopData) {
              this.stops[i][k] = stopData[k];
            }
          }
          break;
        }
      }
    },
    async removeStop (ctr, callback) {
      if(this.stops[ctr - 1].marker) {
        var marker = this.stops[ctr - 1].marker;
        marker.setVisible(false);
        marker.setMap(null);
        marker = null;
      }
      this.stops.splice(ctr - 1, 1);
      await this.remapStops();

      if(callback) callback();
    },

    async remapStops () {
      var v;
      for(var i=0; i < this.stops.length; i++) {
        v = i + 1;
        this.stops[i].ctr = i + 1;
        this.stops[i].meta.ctr = i + 1;
        this.stops[i].meta.label = String(v);
        this.stops[i].meta.index = i;
        //console.log('remap',  this.stops[i].meta)
      }
      await waitFor(1);
      this.stopsRemapped = true;
    },
    async resetMarkers () {
      if (!this.markers) return;
      for(var i=0; i < this.markers.length; i++) {
        this.markers[i].setMap(null);
        this.markers[i] = null;
      }  
      await waitFor(100);
      this.markers = [];
    },

    async getSuggestions(pos, dist) {
      if (!dist) dist = 30;
      const {lat, lng} = pos;
      var url = `my_hunt/nearby?lat=${lat}&lng=${lng}&distance=${dist}`;
      try {
        var d = await $ax.get(url);
        return d.data;
      } catch (e) {
        console.log(e)
      }
      
      console.log('getSuggestion', d);
    }
  }
})

var MyMarkers = [];
const mapStore = useMap();
const MarkerIcons = {
	'pinmap': 'M0-48c-9.8 0-17.7 7.8-17.7 17.4 0 15.5 17.7 30.6 17.7 30.6s17.7-15.4 17.7-30.6c0-9.6-7.9-17.4-17.7-17.4z',
	'pinsquare': 'M22-48h-44v43h16l6 5 6-5h16z',
	'shield': 'M18.8-31.8c.3-3.4 1.3-6.6 3.2-9.5l-7-6.7c-2.2 1.8-4.8 2.8-7.6 3-2.6.2-5.1-.2-7.5-1.4-2.4 1.1-4.9 1.6-7.5 1.4-2.7-.2-5.1-1.1-7.3-2.7l-7.1 6.7c1.7 2.9 2.7 6 2.9 9.2.1 1.5-.3 3.5-1.3 6.1-.5 1.5-.9 2.7-1.2 3.8-.2 1-.4 1.9-.5 2.5 0 2.8.8 5.3 2.5 7.5 1.3 1.6 3.5 3.4 6.5 5.4 3.3 1.6 5.8 2.6 7.6 3.1.5.2 1 .4 1.5.7l1.5.6c1.2.7 2 1.4 2.4 2.1.5-.8 1.3-1.5 2.4-2.1.7-.3 1.3-.5 1.9-.8.5-.2.9-.4 1.1-.5.4-.1.9-.3 1.5-.6.6-.2 1.3-.5 2.2-.8 1.7-.6 3-1.1 3.8-1.6 2.9-2 5.1-3.8 6.4-5.3 1.7-2.2 2.6-4.8 2.5-7.6-.1-1.3-.7-3.3-1.7-6.1-.9-2.8-1.3-4.9-1.2-6.4z',
	'route': 'M24-28.3c-.2-13.3-7.9-18.5-8.3-18.7l-1.2-.8-1.2.8c-2 1.4-4.1 2-6.1 2-3.4 0-5.8-1.9-5.9-1.9l-1.3-1.1-1.3 1.1c-.1.1-2.5 1.9-5.9 1.9-2.1 0-4.1-.7-6.1-2l-1.2-.8-1.2.8c-.8.6-8 5.9-8.2 18.7-.2 1.1 2.9 22.2 23.9 28.3 22.9-6.7 24.1-26.9 24-28.3z',
	'square': 'M-24-48h48v48h-48z',
	'square_rounded': 'M24-8c0 4.4-3.6 8-8 8h-32c-4.4 0-8-3.6-8-8v-32c0-4.4 3.6-8 8-8h32c4.4 0 8 3.6 8 8v32z',
	'pinf': "M27.648-41.399q0-3.816-2.7-6.516t-6.516-2.7-6.516 2.7-2.7 6.516 2.7 6.516 6.516 2.7 6.516-2.7 2.7-6.516zm9.216 0q0 3.924-1.188 6.444l-13.104 27.864q-.576 1.188-1.71 1.872t-2.43.684-2.43-.684-1.674-1.872l-13.14-27.864q-1.188-2.52-1.188-6.444 0-7.632 5.4-13.032t13.032-5.4 13.032 5.4 5.4 13.032z"
};

let suggestionMarkers = [];
let cyoMarkers = [];

function getMapViewableRadius(map) {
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

function getIcon (k) {
  return {
    path: MarkerIcons[k],
    fillColor: '#cd4b5b',
    fillOpacity: 1,
    strokeColor: '#000',
    strokeWeight: 3,
    size: new google.maps.Size(21, 30),
    scaledSize: new google.maps.Size(21, 30),
    labelOrigin: new google.maps.Point(0,-30),
    anchor: new google.maps.Point(0,0),
  };
}

function makeSuggestionMarkers (data) {
  resetSuggestionMarkers();
  
  console.log('ssss', data)
  const mapStore = useMap();
  const suggs = []; var m, marker = getIcon('shield');
  var i = 0;
  data.forEach((s) => {
    var pos = {lat: parseFloat(s.lat), lng: parseFloat(s.lng)};
    var d = {
      position: pos,
      title: s.title,
      idid: s.idid,
      rid: s.race_id,
      map: mapStore.$state.map,
      icon: marker,
      draggable: true,
      clickable: true,
      label: s.title
    };
    m = new window.google.maps.Marker(d);
    suggestionMarkers.push(m)
    //suggs.push(m);
    console.log('makeSuggestionMarkers', m)
  });

  //mapStore.$state.suggestions = suggs;
}

function resetSuggestionMarkers () {
  const mapStore = useMap();
  if (suggestionMarkers.length > 0) {
    console.log('resetting')
    
    for (let i = 0; i < suggestionMarkers.length; i++) {
      //if (markers[i].setMap) 
      console.log('dddd', suggestionMarkers[i])
      suggestionMarkers[i].setMap(null);
    }

    suggestionMarkers = [];
    console.log('resetting done', suggestionMarkers)
  }
}

export const mapLogic = {
  async toggleSuggestions() {
    const mapStore = useMap();
  
    var mapCenter = mapStore.$state.map.getCenter();
    const {lat, lng} = mapCenter;
    
    const pos = {
      lat: lat(),
      lng: lng()
    };
    const dist = getMapViewableRadius(mapStore.$state.map);
    console.log('map center is ', pos, dist);
    

    if (!mapStore.$state.hasSuggestions) {
      var data = await mapStore.getSuggestions(pos, dist);
      console.log('sssss', data)
      if (data.data && data.status == 'success') {
        mapStore.$state.suggestions = data.data;
        makeSuggestionMarkers(data.data);
      }
      mapStore.$state.hasSuggestions = true;
    } else {
      this.hideSuggestions()
      mapStore.$state.hasSuggestions = false;
    }
    console.log('mapStore.$state.has', data, mapStore.$state.hasSuggestions)
  },
  hideSuggestions() {
    resetSuggestionMarkers();
  
  },
  deleteStop (ctr) {
    console.log('>>> inside deleteStop', ctr)
    
    mapStore.removeStop(ctr);
    this.reLoadMarkers();
  },

  async reLoadMarkers(updateBounds) {
    const mapStore = useMap();
      var stop, m, i = 1;
        mapStore.$state.stops.forEach((stop) => {
          console.log('>>> inside loadMarkers', i)
          if (stop.marker) {
            stop.marker.setLabel(`${i}`);
            i++;
          }
        })
        await mapStore.getSuggestions();
        this.redoPaths()
        if (updateBounds) this.setMapBounds()
    },

  async loadMarkers(updateBounds) {
    
      var stop, m, i = 0;
        this.resetMarkers();
        MyMarkers = [];
        //mapStore.$state.markers = [];
        mapStore.$state.stops.forEach((stop) => {
          console.log('>>> inside loadMarkers', i)
          //m = {...{}, ...stop.meta};
          //MyMarkers[i] = this.addMarker(m);
          //i++
          

          if (stop.marker) {
            stop.marker.setMap(mapStore.$state.map)
            stop.marker.setVisible(true);
            
          }
        })
        
        this.redoPaths()
        if (updateBounds) this.setMapBounds()
    },

    resetMarkers() {
      
    },

    setPaths() {
      
      const paths = [];
      //mapStore.$state.poly.setMap(null);
      if (mapStore.totalStops > 1) {
        //const bounds = new google.maps.LatLngBounds()
        mapStore.$state.stops.forEach((stop) => {
          console.log('ssssss', stop.meta.position)
          paths.push(stop.meta.position)
        })
        //console.log(bounds)
        //if (markers.length > 3) this.$refs.map.fitBounds(bounds)
        mapStore.$state.poly.setPath(paths);
        //mapStore.$state.poly.setMap(mapStore.$state.map);
      }

    },

    setMapBounds() {
      
      const bounds = new google.maps.LatLngBounds()
      mapStore.$state.stops.forEach((stop) => {
        bounds.extend(stop.meta.position)
      });
      //console.log(bounds)
      if (mapStore.$state.map) mapStore.$state.map.fitBounds(bounds)
    },

    handleMarkerDrag2(event, marker) {
      
      console.log(`${event.latLng.lat()}, ${event.latLng.lng()}`);

      const pos = {lat: event.latLng.lat(), lng: event.latLng.lng()};
      this.setAddress(marker, {pos});
      console.log('>>>> handleMarkerDrag', mapStore.$state.stops)
      //this.setPaths()
      
  },

  redoPaths() {
      
      mapStore.$state.poly.setMap(null);
      const paths = [];
      mapStore.$state.stops.forEach((s) => {
        var p = s.marker.getPosition();
        paths.push(p)
      });
      mapStore.$state.poly.setPath(paths);
      mapStore.$state.poly.setMap(mapStore.$state.map)
    },

    addMarker (obj) {
      
      //obj.icon = {...{},...icon};
      obj.map = mapStore.$state.map;
      var marker = new window.google.maps.Marker({...{}, ...obj });

      const onDrag = (event) => {
        useDebounceFn(this.redoPaths(), 8);
      }

      marker.addListener('drag', onDrag);
      marker.addListener('dragend', (event) => onDrag(event));
      marker.addListener('click', (event) => this.handleMarkerClick(event, marker));
//      console.log('>>>>>------addMarker---------', mapStore.$state.stops, mapStore.$state.markers)
      return marker;
    },

    setAddress (meta, location) {

      try {
        const {lat, lng} = location;
        location = new google.maps.LatLng(lat, lng);
      } catch (e) {
        
      }
      console.log('setAddress', location)
      
      var address;
      mapStore.updateStop(meta, {address, position: location});
      var geocoder = new window.google.maps.Geocoder();
        geocoder.geocode({
          'latLng': location
        }, function(results, status) {
          if (status == google.maps.GeocoderStatus.OK) {
            if (results[0]) {
              console.log('address is', results[0].formatted_address);
              address = results[0].formatted_address;
              mapStore.updateStop(meta, {address});
            }
          }
        });
    },

    placeMarker(location) {
      
      const idx = mapStore.$state.stops.length;
      console.log('placeMarker', location, idx)
      
      var meta = {
            position: location, 
            draggable: true,
            clickable: true,
            index: idx,
            label: ''+ (idx + 1),
            ctr: idx + 1
            //meta: { position: location, active: true, lat: loc.lat, lng: loc.lng, title: null, clue: null, todos: null, clue_image: null, clue_image_path: null, clue_image_name: null, clue_location: null }

        };
        this.setAddress(meta, location);
        const marker = this.addMarker(meta);
        var address;
        
        const pos = {lat: location.lat(), lng: location.lng()};
        var stop = {
          meta, title: '', clue: '', challenge: '', pos, address, marker
        };
        mapStore.addStop(stop);
        this.setPaths();
        console.log('>>>> STATE', mapStore.$state)
        
    },
    
     handleMarkerDrag(event, marker) {
        
        console.log(`${event.latLng.lat()}, ${event.latLng.lng()}`);

        const pos = {lat: event.latLng.lat(), lng: event.latLng.lng()};
        this.setAddress(marker, {pos});
        console.log('>>>> handleMarkerDrag', mapStore.$state.stops)
        this.setPaths()
        
    },

    handleMarkerClick(event, marker) {
      
      var stop = mapStore.$state.stops[marker.index];
      const address = stop.address || '';
      var content = `<div>
                        <b>Stop ${marker.ctr}</b><br>
                        <p>${address}</p>
                      </div>`;

      const infowindow = new google.maps.InfoWindow({
        content: '<p>S</p>',
      });

        console.log('handleMarkerClick', `${event.latLng.lat()}, ${event.latLng.lng()}`, event);
        infowindow.setContent(content)
        infowindow.open({
          anchor: marker,
          map: mapStore.$state.map,
          shouldFocus: false,
        });
        
    }

      
    
}
*/