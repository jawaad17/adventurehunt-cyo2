import { useHunt } from '@/stores/hunt';

const fmap = {
  title: 'huntName',
  startdate: 'huntDate',
  cyo_pass: 'huntPassword',
  cyo_location: 'huntLocation',
  cyo_vemail: 'huntVerificationEmail',
  cyo_vtype: 'huntVerificationType',
  race_id: 'huntId',
  startdateh: 'huntDate_h',
  startdatem: 'huntDate_m',
  startdatea: 'huntDate_a',
}

function transformHuntData (h) {
  if (h.startdate) {
    h.startdate = h.startdate.split(' ')[0];
  }
  if (h.startdate2) {
    
    var st = h.startdate2.split(' ');
    h.startdatea = st[2] || '';
    if (st[1]) {
      var hm = st[1].split(':');
      h.startdateh = hm[0];
      h.startdatem = hm[1];
    } else {
      h.startdateh = '';
      h.startdatem = '';
    }
    
  }
  return h;
}

export default {
  initVal () {
    const huntStore = useHunt();
    var fld, k, $h = transformHuntData(huntStore.$state.currentHunt?.hunt);
    var init = {};
    
    console.log(JSON.stringify($h))
    for (fld in fmap) {
      k = fmap[fld];
      if ($h[fld]) init[k] = $h[fld];
    }
    console.log('inval', init)
    return init;
  },
  
  async process (data) {
    const huntStore = useHunt();
    //prepare step1 data for sending to API via wsave_info 
    //console.log('process', huntStore.$state.currentHunt.hunt.race_id, data);
    const raceId = huntStore.$state.currentHunt.hunt.race_id;
    const status = huntStore.$state.currentHunt.hunt.my_status;
    var post = {race_id: raceId, via: 'syncInfo'};

    if (status == 'steps_completed') {
      post.is_finalized = true;
    }

    var fld, k;
    for (fld in fmap) {
      k = fmap[fld];
      if (data[k]) post[fld] = data[k];
    }

    var ok = true; //for now
    huntStore.wsave_info(post);
    ok = await huntStore.syncWizard('syncInfo');
    console.log('step1 logic', post, huntStore.$state)

    return ok;
  }
}
