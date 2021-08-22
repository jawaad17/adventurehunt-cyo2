import { waitFor } from '@/hooks/helpers';
import { doFetch, $ax } from '@/hooks/utils';
import { defineStore } from 'pinia';

const baseWizard = {
  race_id: null,
  stops: [],
  teams: {},
  players: {},
  final: false
};

export const useHunt = defineStore('hunt', {
  state () {
    
    
    return {
      wizard: {},
      currentHunt: {}
    }
  },
  getters: {
    getCurrent (state) {
      return state.currentHunt;
    },
    getCurrentId (state) {
      return state.currentHunt.race_id;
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
    async initHunt (id) {
      console.log('initHunt', id)
      if (!id) return;
      
      const url = `my_hunt/view?race_id=${id}`;
      try {
        const { data } = await $ax.get(url);
        console.log('sssssss', data)
        if (data.data && data.status == 'success') {

          if (!data.data.hunt.wizard) {
            baseWizard.race_id = id;
            data.data.hunt.wizard = { ...baseWizard };
          } else if (data.data.hunt.wizard.final) {
            data.data.hunt.wizard.final = false;
          }
          this.currentHunt = { ...data.data };
          console.log('wwww', this.currentHunt)
        }
      } catch (e) {
        console.log(e)
      }
    },
    async syncWizard() {
      var post = this.wizard;
      if(post.race_id === undefined) {
        post.race_id = this.state.currentHunt.hunt.race_id;
      }
      console.log('syncWiz', post)
      
      try {
        $ax.post('my_hunt/wsave', post)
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
    wsave_stops(obj) {
     
      this.wizard.stops = obj;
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
  }
});