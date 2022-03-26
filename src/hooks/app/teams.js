//define the main cyo map here
import { useAppUtils } from '@/hooks/app-utils';
import { useHunt } from '@/stores/hunt';
import { createPinia } from 'pinia';
import { reactive } from 'vue';
const pinia = (import.meta.env.SSR) ? createPinia() : null;

const { $ax } = useAppUtils();

class Teams {
  constructor () {
    this.huntStore = useHunt(pinia);
    this.store = reactive({teamsData: '', forUpdate: {team: {}}, pickedPlayers: [], pickedPlayer: '', team: '', instagram: ''});
    this.initDone = false;

    /*setTimeout(() => {
      //this.init();
      this.initDone = true;
    }, 280)
*/
  }
  mountCheck () {
    console.log('mountCheck players', this.huntStore.$state.currentHunt?.players)
    if (this.initDone) {
      if (this.huntStore.$state.currentHunt?.players) {
        var p = this.huntStore.$state.currentHunt?.players;
        if (p.length > 0 && this.store.players.length < 1) {
          this.init();
        }
      }
    }
  }
  reset () {
    this.store.pickedPlayers = [];
    this.store.team = '';
    this.store.instagram = '';
    this.store.pickedPlayer = '';
    this.store.forUpdate = {team: {}};
  }
  async init () {
    this.initDone = false;
    const hunt = this.huntStore.$state.currentHunt.hunt;
    this.huntId = hunt.race_id;
    const teamsData = await this.huntStore.getTeams();
    if (!teamsData.available_players) {
      teamsData.available_players = [];
    }
    console.log({teamsData})
    this.store.teamsData = teamsData;
    this.reset();
    this.initDone = true;
  }

  addPlayer(pid) {
    if (!pid) return;
    console.log({pid})
    let curr;
    const aPlayers = this.store.teamsData.available_players;
    console.log({aPlayers})
    for(var i = 0; i < aPlayers.length; i++) {
      if (aPlayers[i].id == pid) {
        curr = aPlayers[i];
        console.log({curr})
        this.store.pickedPlayers.push(curr);
        this.store.teamsData.available_players.splice(i, 1)
      }
    }
  }
  removePlayer (pid) {
    let curr;
    const aPlayers = this.store.teamsData.available_players;
    const pPlayers = this.store.pickedPlayers;
    console.log({pid, aPlayers})
    for(var i = 0; i < pPlayers.length; i++) {
      if (pPlayers[i].id == pid) {
        curr = pPlayers[i];
        console.log({curr})
        this.store.teamsData.available_players.push(curr);
        this.store.pickedPlayers.splice(i, 1)
      }
    }
  }
  async saveTeam (team, instagram) {
    console.log({team, instagram, d: this.store})
    this.store.team = team;
    this.store.instagram = instagram;
    if (this.store.team != '' && this.store.instagram != '' &&
      this.store.pickedPlayers.length > 0
    ) {
      const pids = this.store.pickedPlayers.map((pp) => pp.id);
      const t = {
        teams: [
          { team: {
              name: this.store.team, 
              instagram: this.store.instagram,
            },
            players: pids
          }
        ]
      }
      console.log({t})
      try {
        const ok = await this.huntStore.addTeam(t);
        return ok;
      } catch (e) {
        console.log(e)
        return false;
      }
      
    } else {
      alert('Please complete the team details.');
      return false;
    }
  }

  initUpdateTeam (tdata) {
    console.log({tdata});
    this.store.forUpdate = tdata;
  }

  addUpPlayer(pid) {
    if (!pid) return;
    console.log({pid})
    let curr;
    const aPlayers = this.store.teamsData.available_players;
    console.log({aPlayers})
    for(var i = 0; i < aPlayers.length; i++) {
      if (aPlayers[i].id == pid) {
        curr = aPlayers[i];
        console.log({curr})
        curr.add = true;
        this.store.pickedPlayers.push(curr);
        this.store.forUpdate.players.push(curr);
        this.store.teamsData.available_players.splice(i, 1)
      }
    }
    
  }

  async resetForUpdate(tid) {
    const teamsData = await this.huntStore.getTeams();
    this.store.teamsData = teamsData;
    let forUpdate;
    this.store.teamsData.teams.forEach((r) => {
      if (r.team.team_id == tid) {
        forUpdate = r;
      }
    });
    console.log('resetForUpdate', {teamsData, forUpdate})
    this.store.forUpdate = forUpdate;
  }

  async removeUpPlayer (pid) {
    let curr;
    
    //check first if it is recently added
    let isRecent = -1;
    let loc = 0;
    this.store.forUpdate.players.forEach((p) => {
      if (p.id == pid && p.add) {
        isRecent = loc;
        //console.log({isRecent})
      }
      loc++;
    });

    if (isRecent > 0) {
      let curr;
      const aPlayers = this.store.teamsData.available_players;
      const pPlayers = this.store.forUpdate.players;
      console.log({pid, aPlayers, pPlayers})
      for(var i = 0; i < pPlayers.length; i++) {
        if (pPlayers[i].id == pid) {
          curr = pPlayers[i];
          console.log({curr})
          this.store.teamsData.available_players.push(curr);
          this.store.pickedPlayers.splice(i, 1)
          this.store.forUpdate.players.splice(i, 1)
        }
      }
      console.log({u: this.store.forUpdate, pid, aPlayers, pPlayers})
    } else {
      const c = confirm('Are you sure? This will remove the player in this team.');
      if (!c) return;
      const rData = {
        race_id: this.huntId,
        team_id: this.store.forUpdate.team.team_id,
        players: [pid]
      };
  
      const ok = await this.huntStore.removeTeamPlayer(rData);
      await this.resetForUpdate(rData.team_id);
    }
  }
  
  async deleteTeam (t) {
    const team_id = t;
    const ok = await this.huntStore.deleteTeam({ team_id });
    return ok;
  }

  async updateTeam () {
    
    console.log({up: this.store.forUpdate})
    if (this.store.forUpdate.team != '' && this.store.forUpdate.instagram != '' 
    ) {
      let pids = [];
      this.store.forUpdate.players.forEach((pp) => {
        if (pp.add && pp.add === true) {
          pids.push( pp.id )
        }
      });

      const t = {
        teams: [
          { team: {
              team_id: this.store.forUpdate.team.team_id,
              name: this.store.forUpdate.team.team_name, 
              instagram: this.store.forUpdate.team.instagram,
            }
          }
        ]
      }
      console.log({pids, t})
      try {
        const ok = await this.huntStore.addTeam(t);
        if (pids.length > 0) {
          const tt = {
            team_id: this.store.forUpdate.team.team_id,
            players: pids
          };
          await this.huntStore.addTeamPlayers(tt)
        }
        return ok;
      } catch (e) {
        console.log(e)
        return false;
      }
      
    } else {
      alert('Please complete the team details.');
      return false;
    }
  }
}

export const teamLib = new Teams();
