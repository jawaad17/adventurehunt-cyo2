//define the main cyo map here
import { doFetch, $ax } from '@/hooks/utils';
import { defineStore } from 'pinia'
import { waitFor } from '@/hooks/helpers'
import { useDebounceFn } from '@vueuse/core'
import mitt from 'mitt'
import { nanoid } from 'nanoid'

let mainMap = null;

export const useCyoMapStore = defineStore('cyomapstore', {
  state() {
    return {
      routes: {},
      current: null,
    }
  },
  getters: {
    currentRoute (state) {
      if (!state.current) {};

      return state.routes[state.current];
    }
  }
});

class MapCreate {
  constructor () {
    this.store = useCyoMapStore();
    this.stopmarkers = [];
    this.suggestmarkers = [];
    this.stoplines = [];
    this.stoplineColor = '#4986E7';
  }

  async initMap (mapEl, props, gmap) {
    this.gmap = gmap;
    this.gev = gmap.event;
    this.stopPolyline = new gmap.Polyline({strokeColor: this.stoplineColor });
    this.stopInfoWindow = new gmap.InfoWindow({
      content: '<p></p>',
    });

    mainMap = new window.google.maps.Map(mapEl, {
      mapTypeId: props.mapType || "hybrid",
      zoom: props.zoom || 12,
      disableDefaultUI: props.disableUI || false,
      //center: center
    });

    this.map = mainMap;
    var center = await this.getCenterViaBrowser();
    this.map.setCenter(center);
    this.initMapEvent();
  }

  async getCenterViaBrowser() {
    return new Promise((ok, err) => {
      try {
        navigator.geolocation.getCurrentPosition(position => {
          var center = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          ok(center);
        });
      
      } catch (e) {
        err(e);
      }
      
    });
    
  }

  async initMapEvent () {
    this.mapClickListener = this.gev.addListener(this.map, 'click', (event) => {
      this.placeStopMarker(event);
    });
    this.initMapRelatedListeners();
  }

  placeStopMarker (event) {
    const ctr = this.stopmarkers.length + 1;
    const pos = {lat: event.latLng.lat(), lng: event.latLng.lng()};
    const id = 'm:' + nanoid(8);
    var stop = {
      id,
      position: pos,
      ctr: ctr,
      index: ctr - 1,
      label: `${ctr}`,
      map: this.map,
      clickable: true,
      draggable: true,
      address: '',
      meta: {},
    };
    var marker = new this.gmap.Marker(stop);
    this.store.$state.routes[id] = {location: pos, address: '', ctr};
    this.setAddress(marker);
    this.setCurrent(marker);
    this.stopmarkers.push(marker);
    this.stoplines.push(pos);
    this.addStopMarkerListener(marker);
    this.addStopLines();

  }

  addStopLines () {
    this.stopPolyline.setPath(this.stoplines);
    this.stopPolyline.setMap(this.map);
  }

  addStopMarkerListener (marker) {
    marker.addListener('drag', (event) => this.stopMarkerDrag(event, marker));
    marker.addListener('dragend', (event) => this.stopMarkerDrag(event, marker));
    marker.addListener('click', (event) => this.stopMarkerClick(event, marker));
  }

  stopMarkerDrag (ev, marker) {
    //const pos = {lat: event.latLng.lat(), lng: event.latLng.lng()};
    console.log(marker.position, marker.index);
    this.setCurrent(marker);
    this.setAddress(marker);
    this.stoplines[marker.index] = marker.position;
    this.stopPolyline.setPath(this.stoplines);
    this.store.$state.routes[marker.id].location = marker.position;
  }

  stopMarkerClick (ev, marker) {
    this.setCurrent(marker);
    var content = `
      <div class="stop-marker-box" data-index="${marker.index}">
        <b>Stop ${marker.ctr}</b><br>
        <p>${marker.address}</p>
        <p><a href="javascript:;" onclick="$cyoMapLib.removeStopMarker(${marker.index})" class="del">x</a></p>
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
      console.log('infowin', index, link);
    });
  }

  removeStopMarker (index) {
    console.log('remo', index);
    var marker = this.stopmarkers[index];
    this.stopmarkers[index].setMap(null);
    this.stopmarkers.splice(index, 1);
    this.redoStopLines();
    this.updateStopMarkersIndex();
    this.store.$state.routes[marker.id] = null;
    delete this.store.$state.routes[marker.id];

    if(this.stopmarkers[index - 1]) {
      this.setCurrent(this.stopmarkers[index - 1]);
    }
  }

  redoStopLines () {
    const locs = [];
    this.stopPolyline.setMap(null);
    this.stopPolyline = null;
    this.stopmarkers.forEach((m) => {
      locs.push(m.position);
    });
    this.stoplines = locs;
    console.log('stops', this.stoplines, this.stopmarkers)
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

  setCurrent (marker) {
    this.store.$state.current = marker.id;
  }
}

function $$(r) {
  return document.querySelectorAll(r);
}
export const cyoMapLib = new MapCreate();