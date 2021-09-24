//define the main cyo map here
import { useAppUtils } from '@/hooks/app-utils';
import { useHunt } from '@/stores/hunt';
import { createPinia } from 'pinia';
import { reactive } from 'vue';
const pinia = (import.meta.env.SSR) ? createPinia() : null;

const { $ax } = useAppUtils();

class ChallengeVerification {
  constructor () {
    this.store = reactive({data: {}});
    
  }

  async init (id, team, stop) {
    const url = `my_hunt/team_stop?id=${id}&team=${team}&stop=${stop}`;
    const { data } = await $ax.get(url);
    console.log('d', data)
    if (data.data && data.status == 'success') {
      this.store.data = data.data
    }
  }

}

export const challengeVerificationLib = new ChallengeVerification();
