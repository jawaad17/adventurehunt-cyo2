//define the main cyo map here
import { useAppUtils } from '@/hooks/app-utils';
import { useHunt } from '@/stores/hunt';
import { createPinia } from 'pinia';
import { reactive } from 'vue';
const pinia = (import.meta.env.SSR) ? createPinia() : null;

const { $ax } = useAppUtils();

class Players {
  constructor () {
    this.huntStore = useHunt(pinia);
    this.store = reactive({players: []});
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
  init () {
    this.initDone = false;
    this.initPlayersFromHunt();
    this.removeBlankRows();

    // Remove entries where firstname, lastname and email are all empty
    this.store.players = this.store.players.filter((p) => {
      const allEmpty = !(p.firstname || '').trim() && !(p.lastname || '').trim() && !(p.email || '').trim();
      return !allEmpty;
    });

    if (this.store.players.length < 1) {
      for(var i=1; i < 2; i++) {
        this.store.players.push({firstname: '', lastname: '', email:''})
      }
    }
    this.initDone = true;
  }

  initPlayersFromHunt () {
    const players = this.huntStore.$state.currentHunt?.players;
    console.log('ccc', this.huntStore.$state.currentHunt?.players)
    var k, p;
    if (players) {
      players.forEach((p) => {
        if (p.email.indexOf('+bot') < 0) {
          this.store.players.push({
            firstname: p.first_name,
            lastname: p.last_name,
            email: p.email,
            team: p.team_id,
            order_info: p.order_info || null
          });
        }
      })
    }
  }

  createPlayersObj () {
    const playersObj = {};
    this.store.players.forEach((p) => {
      // Skip players with order_info — they are already ordered and not editable
      if (p.email !== '' && !p.order_info) {
        playersObj[p.email] = p;
      }
    })
    return playersObj;
  }

  async syncPlayers () {
    const playersObj = this.createPlayersObj();
    this.huntStore.wsave_players(playersObj);
    return await this.huntStore.syncWizardPicked({players: playersObj, via: 'syncPlayers'});
  }

  check (idx) {
    var p = this.store.players[idx];
    if (p.ok != undefined && p.ok === false) {
      alert('Make sure to add your members’ names and email addresses before continuing.')
    }
  }

  add (idx, obj) {
    const p = this.store.players[idx];
    if (p && p.order_info) return; // do not edit players with order_info
    console.log({idx, obj})
    for (var k in obj) {
      this.store.players[idx][k] = obj[k]
    }
    if (k == 'email') {
      var ok = this.isOk(this.store.players[idx], idx)
      this.store.players[idx]['ok'] = ok
      console.log('okok', ok, this.store.players[idx])
    }
  }
  remove (idx) {
    const p = this.store.players[idx];
    if (p && p.order_info) return; // do not remove players with order_info
    this.store.players.splice(idx, 1);
  }

  addAnother () {
    //console.log(this.store.max)
    
    //if (!this.playersComplete() && this.rowsFilled()) {
    if (!this.playersComplete()) {
        this.store.players.push({firstname: '', lastname: '', email:''})
    } 
  }

  rowsFilled() {
    var p, ok = true;
    for(var i = 0; i < this.store.players.length; i++) {
      p = this.store.players[i];
      ok = this.isOk(p);
      if (!ok) break;
    }

    return ok;
  }

  isOk(p, idx, currPlayers) {
    var found;
    if (!currPlayers) {
      currPlayers = this.store.players
    }

    if (p.firstname != '' && p.lastname != '' && p.email.indexOf('@') > 0 && p.email.indexOf('.') > 0) {
      found = currPlayers.find((pp, index) => {
        if (idx != undefined && idx != null) {
          //console.log('dixidf', idx, index)
          return pp.email.toLowerCase() == p.email.toLowerCase() && index != idx
        } else {
          return pp.email.toLowerCase() == p.email.toLowerCase()
        }
        
      });
      //console.log('found ', found)
      return (found) ? false : true;
    }
    return false;
  }

  maxPlayers () {
    return this.huntStore.$state.currentHunt.hunt.players_max
  }

  playersComplete() {
    const maxp = this.huntStore.$state.currentHunt.hunt.players_max;
    const total = this.store.players.length;
    this.huntStore.$state.wizard.players = [...[], ...this.store.players]
    console.log(this.huntStore.$state)
    return maxp <= total;
  }

  removeBlankRows() {
    var p, pp = [];
    this.store.players = this.store.players.filter(this.isOk)
  }

  addParticipantCsv(players, currPlayers) {
    console.log('addParticipantCsv', players)
    this.removeBlankRows()
    const maxp = this.huntStore.$state.currentHunt.hunt.players_max;
    var ctr = 0, ok = true, fname, lname, email, p, player;
    for(var i=0; i < players.length; i++) {
     
        p = players[i];
        email = p["Email"] || p['email'];
        lname = p['Last Name'] || p['LastName'] || p['lastname'] || p['last_name'];
        fname = p['First Name'] || p['FirstName'] || p['firstname'] || p['firstname'];
        player = {firstname: fname, lastname: lname, email: email};
      try {
        ok = this.isOk(player, null, this.store.players)
      } catch (e) {
        ok = false;
      }
      
      if (ok && !this.playersComplete()) {
        this.store.players.push(player)
      }
    }
  }

  createInput(file) {
    var reader = new FileReader();
    var vm = this;
    reader.onload = (function(theFile) {
      return function(e) {
        var obj = vm.CSVToArray(e.target.result);
        vm.addParticipantCsv.apply(vm, [obj, vm.store.players]);
      };
      })(file);
      // Read the file as text
      reader.readAsText(file);

  }

  onFileChange(e) {

    var files = e.target.files || e.dataTransfer.files;
    if (!files.length)
        return;
    console.log(['giles', files])
    if(files[0].type != 'text/csv') {
      alert('Please add csv file only.');
      return;
    }
    this.createInput(files[0]);
  }
  
  CSVToArray( strData, strDelimiter ){
    // Check to see if the delimiter is defined. If not,
    // then default to comma.
    strDelimiter = (strDelimiter || ",");

    // Create a regular expression to parse the CSV values.
    var objPattern = new RegExp(
        (
            // Delimiters.
            "(\\" + strDelimiter + "|\\r?\\n|\\r|^)" +

            // Quoted fields.
            "(?:\"([^\"]*(?:\"\"[^\"]*)*)\"|" +

            // Standard fields.
            "([^\"\\" + strDelimiter + "\\r\\n]*))"
        ),
        "gi"
        );


    // Create an array to hold our data. Give the array
    // a default empty first row.
    var arrData = [];
    var headers = [];
    var headersFound = false;
    var headerIndex = 0;

    // Create an array to hold our individual pattern
    // matching groups.
    var arrMatches = null;


    // Keep looping over the regular expression matches
    // until we can no longer find a match.
    while (arrMatches = objPattern.exec( strData )){

        // Get the delimiter that was found.
        var strMatchedDelimiter = arrMatches[ 1 ];

        // Check to see if the given delimiter has a length
        // (is not the start of string) and if it matches
        // field delimiter. If id does not, then we know
        // that this delimiter is a row delimiter.
        if (strMatchedDelimiter.length && strMatchedDelimiter !== strDelimiter){

            // Since we have reached a new row of data,
            // add an empty row to our data array.
            arrData.push( {} );
            headersFound = true;
            headerIndex = 0;
        }

        var strMatchedValue;

        // Now that we have our delimiter out of the way,
        // let's check to see which kind of value we
        // captured (quoted or unquoted).
        if (arrMatches[ 2 ]){

            // We found a quoted value. When we capture
            // this value, unescape any double quotes.
            strMatchedValue = arrMatches[ 2 ].replace(new RegExp( "\"\"", "g" ),"\"");

        } else {

            // We found a non-quoted value.
            strMatchedValue = arrMatches[ 3 ];

        }


        // Now that we have our value string, let's add
        // it to the data array.
        if (!headersFound) {
          headers.push(strMatchedValue);
        } else {
          arrData[arrData.length -1][headers[headerIndex]] = strMatchedValue;
          headerIndex ++;
        }
    }

    // Return the parsed data.
    console.log('parz', arrData)
    return( arrData );
  }
}

export const playerLib = new Players();
