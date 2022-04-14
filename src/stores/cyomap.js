import { defineStore } from 'pinia';
export const useCyoMapStore = defineStore('cyomapstore', {
  state() {
    return {
      routes: {},
      current: null,
      focusedRoute: null,
      setupStopsOk: false,
      setupStopIssue: []
    }
  },
  getters: {
    currentRoute (state) {
      console.log('store currentRoute', state.current)
      if (!state.current) {};

      return state.routes[state.current];
    }
  },

  actions: {
    getCurrentRoute () {
      const c = this.current;
      console.log('getCurrentRoute', c, this.routes)
      if (!c) return;
      
      return this.routes[c];
    },
    setRouteData (routeId, key, val, add) {
      console.log('setRouteData', {routeId, key, val, add})
      if (!add) {
        this.routes[routeId][key] = val;
      } else {
        if (!this.routes[routeId][key]) this.routes[routeId][key] = [];
        this.routes[routeId][key].push(val);
      }
    },
    removeRouteChallenge (routeId, cidx) {
      if (this.routes[routeId] && this.routes[routeId].challenges && this.routes[routeId].challenges[cidx]) {
        this.routes[routeId].challenges.splice(cidx, 1);
      }
      
    },
    removeRoute (routeId) {
      //this.routes[routeId] = null;
      //delete this.routes[routeId];

      //console.log('removeRoute>>>>', this.routes);
    },
    getRoutesTotal() {
      //console.log('getRoutesTotal @@@@@@@', this.routes, Object.keys(this.routes).length)
      return Object.keys(this.routes).length
    },
    reviewRoutes () {
      this.setupStopIssue = [];
      const l = Object.keys(this.routes).length;
      this.totalStops = l;
      var r, ok, id;
      if (this.getRoutesTotal() < 3) {
        this.setupStopsOk = false;
        this.setupStopIssue.push('Make sure you have more than 2 stops.');
        return false;
      }

      console.log('>>reviewRoutes', l)
      for (id in this.routes) {
        r = this.routes[id];
        ok = this.checkRouteIfOk(r);
        if (!ok) {
          //console.log('checkRouteIfOk', r)
          this.setupStopsOk = false;
          
          //return false;
          //break;
        }
      }

      let lastStop = r;
      console.log({lastStop})
      if (lastStop.challenges.length > 0 &&
        (lastStop.nochallenge === null)
        ) {
        this.setupStopIssue.push(`The last Stop #${r.ctr} can not have challenge(s).`);
      }

      if (this.setupStopIssue.length > 0) {
        this.setupStopsOk = false;
        return false;
      }

      console.log('>>reviewRoutes<<', l)
      this.setupStopsOk = true;
      
      return true;
    },

    checkRouteIfOk (r) {
      //console.log('checkRouteIfOk', r)
      var notOk = 0;
      if (!r.clue || r.clue == '') {
        this.setupStopIssue.push(`Stops #${r.ctr} is missing a clue.`);
        notOk++;
      }
      if (r.nochallenge && r.nochallenge == true) {

      } else {
        if (r.challenges.length < 1 && r.ctr < this.getRoutesTotal()) {
          notOk++;
          this.setupStopIssue.push(`Stop #${r.ctr} has no challenge(s) set.`);
        }
      }
      //if (!r.address || r.address == '') notOk++;
      
      return (notOk > 0) ? false : true;
      
    }
  }
});