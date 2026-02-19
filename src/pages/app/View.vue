<template>
  
  <client-only>
    <Welcome :id="id" v-if="step == ''" />
    <Step1 v-if="step == '1'" />
    <Step2A v-if="step == '2' " />
    <Step3 v-if="step == '3'" />
    <Step4 v-if="step == '4'" />
    <Step5 v-if="step == '5'" />
    <Step5t v-if="step == '5t'" />
    <StepStats v-if="step == 'stats'" />
    
  </client-only>


</template>
<script>
  import { watch, onMounted } from 'vue';
  import * as VueRouter from 'vue-router';
  import { useHunt } from '@/stores/hunt';
  import { useRouteParams } from '@/hooks/route-params';
  import Welcome from '@/components/steps/Welcome.vue';
  import Step1 from '@/components/steps/Step-1.vue';
  import Step2A from '@/components/steps/Step-2-A.vue';
  import Step3 from '@/components/steps/Step-3.vue';
  import Step4 from '@/components/steps/Step-4.vue';
  import Step5 from '@/components/steps/Step-5.vue';
  import Step5t from '@/components/steps/Step-5t.vue';
  import StepStats from '@/components/steps/StepStats.vue';
  export default {
    components: {
      Welcome, Step1, Step2A, Step3, Step4, Step5, Step5t, StepStats
    },
    async setup() {
      const hunt = useHunt();
      const route = VueRouter.useRoute();
      const router = VueRouter.useRouter();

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

      // Optional: default step when none in URL (uncomment if needed)
      // if (!step.value && !hunt.$state.wizard) {
      //   step.value = 'welcome';
      // }

      // Hash #tid-{teamId}-{stopId} → redirect to dedicated checklist page (no modal)
      const handleHashFragment = () => {
        if (import.meta.env.SSR) return;
        const hash = (route.hash || '').replace(/^#/, '');
        if (!hash.startsWith('tid-')) return;
        const parts = hash.split('-');
        const teamId = parts[1];
        const stopId = parts[2];
        if (teamId && stopId && id.value) {
          router.replace({
            path: `/app/checklist/${id.value}/${stopId}/${teamId}`,
            query: route.query,
            hash: '',
          });
        }
      };

      onMounted(handleHashFragment);
      watch(() => [route.hash, id.value], handleHashFragment);

      return {
        hunt,
        id,
        step,
        subStep,
        router,
      };
    },
  };
</script>