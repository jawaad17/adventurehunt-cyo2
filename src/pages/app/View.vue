<template>
  
  <client-only>
    <Welcome :id="id" v-if="step == ''" />
    <Step1 v-if="step == '1'" />
    <Step2A v-if="step == '2' && subStep == 'a' " />
    <Step3 v-if="step == '3'" />
    <Step4 v-if="step == '4'" />
    <Step5 v-if="step == '5'" />
  </client-only>


</template>
<script>
  import { watch } from 'vue';
  import { useHunt } from '@/stores/hunt';
  import { useRouteParams } from '@/hooks/route-params';
  import Welcome from '@/components/steps/Welcome.vue';
  import Step1 from '@/components/steps/Step-1.vue';
  import Step2A from '@/components/steps/Step-2-A.vue';
  import Step3 from '@/components/steps/Step-3.vue';
  import Step4 from '@/components/steps/Step-4.vue';
  import Step5 from '@/components/steps/Step-5.vue';

  export default {
    components: {
      Welcome, Step1, Step2A, Step3, Step4, Step5
    },
    async setup() {
      const hunt = useHunt();

      const id = useRouteParams('id', async (upId) => {
        await hunt.initHunt(upId);
      });

      const step = useRouteParams('step', async (nstep) => {
        step.value = nstep;
      });
      const subStep = useRouteParams('sub', async (nsub) => {
        subStep.value = nsub;
      });

      await hunt.initHunt(id.value);
     /* if (!step.value && !hunt.$state.wizard) {
        step.value = 'welcome';
      }
*/

      //const huntData = hunt.$state.currentHunt.hunt
      //console.log('>>>>', huntData.race_id, hunt.getCurrent, hunt.$state)
/*
      watch(() => hunt.$state, () => {
        console.log('Hunt State Watcher ', hunt.$state)
      })
*/
      return {
        hunt, id, step, subStep
      }
    }
  }
</script>