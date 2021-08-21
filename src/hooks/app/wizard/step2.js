import { useHunt } from '@/stores/hunt';
import { defineStore } from 'pinia'
import { waitFor } from '@/hooks/helpers'
import { useDebounceFn } from '@vueuse/core'
import mitt from 'mitt'

export const pubsub = mitt();

export const useMap = defineStore('map', {
  // other options...
  state() {
    return {
      map: null,
      poly: null,
      markers: [],
      paths: [],
      stops: [],
      stopsRemapped: false,
      resetMapBounds: false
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
    }
  }
})

var MyMarkers = [];
export const mapLogic = {
  deleteStop (ctr) {
    console.log('>>> inside deleteStop', ctr)
    const mapStore = useMap();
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
        
        this.redoPaths()
        if (updateBounds) this.setMapBounds()
    },

  async loadMarkers(updateBounds) {
    const mapStore = useMap();
      var stop, m, i = 0;
        this.resetMarkers();
        MyMarkers = [];
        //mapStore.$state.markers = [];
        mapStore.$state.stops.forEach((stop) => {
          console.log('>>> inside loadMarkers', i)
          /*m = {...{}, ...stop.meta};
          MyMarkers[i] = this.addMarker(m);
          i++
          */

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
      const mapStore = useMap();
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
      const mapStore = useMap();
      const bounds = new google.maps.LatLngBounds()
      mapStore.$state.stops.forEach((stop) => {
        bounds.extend(stop.meta.position)
      });
      //console.log(bounds)
      if (mapStore.$state.map) mapStore.$state.map.fitBounds(bounds)
    },

    handleMarkerDrag2(event, marker) {
      const mapStore = useMap();
      console.log(`${event.latLng.lat()}, ${event.latLng.lng()}`);

      const pos = {lat: event.latLng.lat(), lng: event.latLng.lng()};
      this.setAddress(marker, {pos});
      console.log('>>>> handleMarkerDrag', mapStore.$state.stops)
      //this.setPaths()
      
  },

  redoPaths() {
      const mapStore = useMap();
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
      const mapStore = useMap();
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

      const mapStore = useMap();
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
      const mapStore = useMap();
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
        const mapStore = useMap();
        console.log(`${event.latLng.lat()}, ${event.latLng.lng()}`);

        const pos = {lat: event.latLng.lat(), lng: event.latLng.lng()};
        this.setAddress(marker, {pos});
        console.log('>>>> handleMarkerDrag', mapStore.$state.stops)
        this.setPaths()
        
    },

    handleMarkerClick(event, marker) {
        console.log(`${event.latLng.lat()}, ${event.latLng.lng()}`, event);
        infowindow.setContent(`<p>${marker.ctr}</p>`)
        infowindow.open({
          anchor: marker,
          map: mapStore.$state.map,
          shouldFocus: false,
        });
        
    }

      
    
}
