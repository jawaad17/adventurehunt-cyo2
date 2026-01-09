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
  import { watch } from 'vue';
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
      const route = useRoute();
      const router = useRouter();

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

      // Handle hash fragments like #tid-21818-26495
      const handleHashFragment = () => {
        if (!import.meta.env.SSR && route.hash) {
          const hash = route.hash.substring(1); // Remove the #
          
          // Parse hash format: tid-{teamId}-{stopId} or similar
          if (hash.startsWith('tid-')) {
            const parts = hash.split('-');
            if (parts.length >= 2) {
              const teamId = parts[1];
              const stopId = parts[2] || null;
              
              console.log('Hash fragment detected:', { teamId, stopId, hash });
              
              // Wait for component to render, then scroll to element or handle team ID
              nextTick(() => {
                // Try to find element with team ID
                const teamElement = document.querySelector(`[data-team-id="${teamId}"]`);
                if (teamElement) {
                  teamElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  // Optionally highlight the element
                  teamElement.classList.add('highlight-team');
                  setTimeout(() => {
                    teamElement.classList.remove('highlight-team');
                  }, 2000);
                } else {
                  // If element not found, you might want to navigate to a specific step
                  // For example, if it's a team view, navigate to step 5t (teams)
                  if (!step.value || step.value === '') {
                    // Could navigate to teams step if hash contains team ID
                    // router.push(`/app/view/${id.value}/5t`);
                  }
                }
              });
            }
          }
        }
      };

      // Handle hash on mount and route changes
      onMounted(() => {
        handleHashFragment();
      });

      watch(() => route.hash, () => {
        handleHashFragment();
      });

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