import { useHunt } from '@/stores/hunt';
import { defineStore } from 'pinia'
import { waitFor } from '@/hooks/helpers'

export const useMap = defineStore('map', {
  // other options...
  state() {
    return {
      map: null,
      markers: [],
      paths: [],
      stops: [],
      stopsRemapped: false,
      resetMapBounds: false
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
      this.stops.splice(ctr - 1, 1);
      await this.resetMarkers();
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
        console.log('remap',  this.stops[i].meta)
      }
      await waitFor(100);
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
