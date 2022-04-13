import { waitFor } from '@/hooks/helpers';
import { useAppUtils } from '@/hooks/app-utils';
import { defineStore } from 'pinia';
import axios from 'axios';
const baseWizard = {
  race_id: null,
  stops: [],
  teams: {},
  players: {},
  final: false,
  _sync: {}
};

const { $ax } = useAppUtils();

export const useHunt = defineStore('hunt', {
  state () {
    
    
    return {
      wizard: {
        race_id: null,
        stops: [],
        teams: {},
        players: {},
        final: false,
        info: {},
        locationTz: null,
        _sync: {}
      },
      _initwizard: null,
      currentHunt: {},
      challenges: {}
    }
  },
  getters: {
    currentHuntId (state) {
      return state.currentHunt.hunt.race_id;
    },
    getCurrent (state) {
      return state.currentHunt;
    },
    
    getLatestWizard(state) {
      return state.wizard;
    },
    wgetPlayers(state) {
      return state.wizard.players;
    },
    wget(state) {
      return state;
    }
  },
  actions: {
    async initTzGoogle(pos) {
      if(this.wizard.locationTz != null) return;
      const locstr = `${pos.lat}%2C${pos.lng}`;
      const key = import.meta.env.VITE_GOOGLEMAPS_KEY;
      const time = new Date().getTime();
      const url = `https://maps.googleapis.com/maps/api/timezone/json?location=${locstr}&timestamp=${time}&key=${key}`;
      
      const res = await axios.get(url);
      this.wizard.locationTz = res.data;
      console.log('initTz', {res})
    },

    async setTzIpGeo() {
      if(this.wizard.locationTz != null) return;
      const r = this.wizard.stops[0];
      const key = import.meta.env.VITE_IPGEO_KEY;
        
      if (r) {
        console.log({r, ss: this.wizard.stops})
        const pos = r.position;
        const url = `https://api.ipgeolocation.io/timezone?apiKey=${key}&lat=${pos.lat}8&long=${pos.lng}`;
        
        const res = await axios.get(url);
        this.wizard.locationTz = res.data;
        console.log('initTz@@@@', {res})
      }

    },

    getCurrentId () {
      return this.currentHunt.hunt.race_id;
    },
    getChallenges (key) {
      if (!this.challenges[key]) return [];
      return this.challenges[key].children;
    },

    async initChallenges () {
      try {
        const { data } = await $ax.get(`my_hunt/challenges`);
        if (data.data && data.status == 'success') {
          this.challenges = data.data;
          console.log('=== challenges set', this.challenges)
        }
      } catch (e) {
        console.log(e)
      }
    },

    async initHunt (id) {
      console.log('=========== initHunt', id)
      if (!id) return;
      
      const url = `my_hunt/view?race_id=${id}`;
      try {
        const { data } = await $ax.get(url);
        console.log('call '+url, data)
        if (data.data && data.status == 'success') {

          if (!data.data.hunt.wizard) {
            baseWizard.race_id = id;
            data.data.hunt.wizard = { ...baseWizard };
            
          } else if (data.data.hunt.wizard.final) {
            data.data.hunt.wizard.final = false;
          }
          this.currentHunt = { ...data.data };
          this.wizard.race_id = id;

          if (this.currentHunt.hunt?.wizard) {
            this._initwizard = this.currentHunt.hunt?.wizard;
            if (this.wizard.stops.length < 1 && 
              this._initwizard.stops && this._initwizard.stops.length > 0) {
              this.wizard.stops = this._initwizard.stops;
            }
          }
          console.log('wwww', this.currentHunt)
        }
      } catch (e) {
        console.log(e)
      }
      await this.initChallenges();
    },

    async syncWizard(via) {
      var post = this.wizard;
      if(!post.race_id) {
        post.race_id = this.getCurrentId();
      }
      if (via) {
        post.via = via;
        if (via == 'mapSync') {
          var status = this.currentHunt.hunt.my_status;
          if (status == 'steps_completed') {
            console.log('>>> no sync for finalized hunt')
            return;
          }
        }
      }
      
      console.log('~> syncing wizard to api', post.race_id, post)
      
      if (!post.race_id) {
        alert('HuntId needed here.')
      }

      await this.setTzIpGeo();
      post.tz = this.wizard.locationTz?.timezone || null;
      console.log('syncWizrd call', {post})
      try {
        await $ax.post('my_hunt/sync', post)
        if (this.wizard.stops_cleared) delete this.wizard.stops_cleared;
        return true;
      } catch (error) {
        console.error(e);
      }
      return false;
    },

    async syncWizardPicked(obj, includes) {
      var post = {}
      post.race_id = this.getCurrentId();
      post = {...obj, ...post}
      console.log('~> syncing picked wizard to api', post.race_id, post)
      
      if (includes) {
        includes.forEach((k) => {
          if (this.wizard[k]) {
            post[k] = this.wizard[k]
          }
        })
      }
      
      if (!post.race_id) {
        alert('HuntId needed here.')
      }
      try {
        await $ax.post('my_hunt/sync', post)
        return true;
      } catch (error) {
        console.error(e);
      }
      return false;
    },

    wsave_info(obj) {
      if(obj.race_id) {
        this.wizard.race_id = obj.race_id;
      }
      this.wizard.info = obj;
    },
    wsave_stopsKv(obj) {
     console.log(' sync routes', obj)
     var objStop;
     if (obj.reset && obj.reset == true) {
      objStop = null;
      this.wizard.stops_cleared = true;
     } else {
      objStop = obj;
     }
      this.wizard.stops = this.makeStops(objStop);
      this.wsave_debug('wsave_stops_kv', obj);
    },
    wsave_stops(arr) {
       this.wizard.stops = arr;
       this.wsave_debug('wsave_stops_ar', arr);
     },
    wsave_players(obj) {
     
      this.wizard.players = obj;
    },
    wsave_teams(obj) {
      //console.log('saveTeam', obj.final)
      this.wizard.final = obj.final;
      this.wizard.teams = obj.teams;
      this.wizard.freeplayers = obj.free;
      
    },
    wsave_debug(key, obj) {
      this.wizard._sync[key] = obj;
    },
    makeStops (obj) {
      if (obj == null) return [];

      var k, stops = [];
      for( k in obj) {
        stops.push(this.makeStop(obj[k]))
      }
      return stops;
    },
    makeStop (stop) {
      var lat, lng;
      if (typeof(stop.location.lat) == 'function') {
        lat = stop.location.lat();
      } else {
        lat = stop.location.lat;
      }
      if (typeof(stop.location.lng) == 'function') {
        lng = stop.location.lng();
      } else {
        lng = stop.location.lng;
      }
      return {
        "index": stop.ctr - 1,
        "position": {
            "lat": lat,
            "lng": lng
        },
        "active": false,
        "lat": lat,
        "lng": lng,
        "title": stop.clue,
        "clue": stop.clue,
        "address": stop.address,
        "id": stop.id,
        "nochallenge": stop.nochallenge || null,
        "challenges": stop.challenges,
        "todos": null,
        "clue_image": null,
        "clue_image_path": null,
        "clue_image_name": null,
        "clue_location": null
      }
    },

    async getTeams () {
      const race_id = this.getCurrentId();
      try {
        const {data} = await $ax.get('my_hunt/teams/all?race_id=' + race_id)
        console.log({data})
        return data.data;
      } catch (e) {
        console.error(e);
        return false;
      }
    },

    async addTeam (data) {
      const race_id = this.getCurrentId();
      data.race_id = race_id;

      if (!data.teams) {
        throw new Error('missing teams.');
        return false;
      }
      try {
        const resp = await $ax.post('my_hunt/teams/add', data);
        console.log({resp})
        return true;
      } catch (e) {
        console.error(e);
        return false;
      }
    },

    async updateTeam (data) {
      const race_id = this.getCurrentId();
      data.race_id = race_id;

      if (!data.teams) {
        throw new Error('missing teams.');
        return false;
      }
      try {
        const resp = await $ax.post('my_hunt/teams/add', data);
        console.log({resp})
        return true;
      } catch (e) {
        console.error(e);
        return false;
      }
    },

    async deleteTeam (data) {
      const race_id = this.getCurrentId();
      data.race_id = race_id;

      if (!data.team_id) {
        throw new Error('missing team id.');
        return false;
      }
      try {
        const resp = await $ax.post('my_hunt/teams/remove_team', data);
        console.log({resp})
        return true;
      } catch (e) {
        console.error(e);
        return false;
      }
    },

    async removeTeamPlayer (data) {
      const race_id = this.getCurrentId();
      data.race_id = race_id;
      if (!data.team_id) {
        throw new Error('missing team id.');
        return false;
      }

      if (!data.players) {
        throw new Error('missing player/s to remove.');
        return false;
      }
      try {
        const resp = await $ax.post('my_hunt/teams/remove_players_from_team', data);
        console.log({resp})
        return true;
      } catch (e) {
        console.error(e);
        return false;
      }
    },

    async addTeamPlayers (data) {
      const race_id = this.getCurrentId();
      data.race_id = race_id;
      if (!data.team_id) {
        throw new Error('missing team id.');
        return false;
      }

      if (!data.players) {
        throw new Error('missing player/s to add.');
        return false;
      }
      try {
        const resp = await $ax.post('my_hunt/teams/add_players_to_team', data);
        console.log({resp})
        return true;
      } catch (e) {
        console.error(e);
        return false;
      }
    },

    async getLogs (lastId) {
      const race_id = this.getCurrentId();
      let lastIdPars = '';
      if (lastId) {
        lastIdPars = `&log_id=${lastId}`;
      }
      try {
        const {data} = await $ax.get('my_hunt/logs?race_id=' + race_id + lastIdPars)
        //console.log({data})
        return data.data;
      } catch (e) {
        console.error(e);
        return false;
      }
    },

    async resetTestHunt () {
      const race_id = this.getCurrentId();
      try {
        const {data} = await $ax.post('my_hunt/reset_testhunt?race_id=' + race_id)
        console.log('resetTestHunt', {data})
        return data;
      } catch (e) {
        console.error(e);
        return false;
      }
    }
  }
});