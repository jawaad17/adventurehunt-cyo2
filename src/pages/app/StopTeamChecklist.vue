<template>
  <client-only>
    <div class="min-h-screen bg-gray-50 py-8">
      <div class="w-11/12 mx-auto">
        <div class="bg-white rounded-lg shadow-lg p-6">
          <div v-if="loading" class="flex items-center justify-center py-12">
            <div class="text-medium-gray">Loading checklist...</div>
          </div>
          
          <div v-else-if="error" class="py-8 text-center">
            <div class="text-red-600 mb-4">{{ error }}</div>
            <button @click="goBack" class="btn btn-primary">Go Back</button>
          </div>
          
          <div v-else-if="formData">
            <div class="mb-6 pb-4 border-b border-light-gray">
              <h1 class="text-2xl font-semibold text-gray-900">
                team: <b>{{ formData.teamName || '—' }}</b> adventurelist for stop <em>#{{ formData.stopNumber || '—' }}</em>
              </h1>
            </div>
            
            <StopTeamChecklistForm
              :form-data="formData"
              :submit-base-url="contentPath"
              @saved="handleSaved"
              @error="handleError"
            />
          </div>
        </div>
      </div>
    </div>
  </client-only>
</template>

<script>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useHunt } from '@/stores/hunt';
import { useAppUtils } from '@/hooks/app-utils';
import StopTeamChecklistForm from '@/components/StopTeamChecklistForm.vue';

export default {
  name: 'StopTeamChecklist',
  components: {
    StopTeamChecklistForm,
  },
  setup() {
    const route = useRoute();
    const router = useRouter();
    const huntStore = useHunt();
    const { $ax } = useAppUtils();
    
    const loading = ref(true);
    const error = ref('');
    const formData = ref(null);
    const contentPath = ref('/races');

    function getRaceId() {
      return route.params.raceId || huntStore.getCurrentId() ? String(route.params.raceId || huntStore.getCurrentId()) : null;
    }

    function parseHashForTeamAndStop() {
      if (typeof window === 'undefined' || !window.location) return null;
      const h = window.location.hash;
      if (h && h.indexOf('#tid-') > -1) {
        const ids = h.split('-');
        if (ids.length >= 3 && ids[2] !== undefined) {
          return {
            team: ids[1],
            stop: ids[2],
          };
        }
      }
      return null;
    }

    async function loadChecklist(raceId, stopId, teamId) {
      loading.value = true;
      error.value = '';
      
      try {
        // New API format: /race/stop_team_checklist?race_id=X&stop_id=Y&team_id=Z
        const url = `/race/stop_team_checklist?race_id=${raceId}&stop_id=${stopId}&team_id=${teamId}`;
        const { data: result } = await $ax.get(url);
        
        if (result.status === 'success' && result.data) {
          const apiData = result.data;
          
          // Transform API data to form data structure
          formData.value = {
            teamName: apiData.team?.name || '',
            stopNumber: apiData.stop?.ordinal || '',
            maxPointsFun: apiData.stop?.require_points_fun || 0,
            maxPointsAdventure: apiData.stop?.require_points_adventure || 0,
            teamId: String(apiData.team?.id || teamId),
            raceId: String(apiData.race?.id || raceId),
            stopId: String(apiData.stop?.id || stopId),
            deniedReason: apiData.team_stop_status?.denied_reason || '',
            vstatus: apiData.team_stop_status?.vstatus || 'pending',
            instagram: apiData.team_stop_status?.instagram || '',
            checklists: apiData.checklists?.map((c) => ({
              id: c.id,
              item: c.item,
              approved: c.is_approved || false,
              denied: c.is_denied || false,
              points_adventure: c.points_adventure ?? 0,
              points_fun: c.points_fun ?? 0,
              // Default (task) points so we can restore when user switches Denied → Approve
              default_points_adventure: c.task_points_adventure ?? c.points_adventure ?? 0,
              default_points_fun: c.task_points_fun ?? c.points_fun ?? 0,
            })) || [],
            currentAdventurePoints: apiData.team_stop_status?.current_adventure_points || 0,
            currentFunPoints: apiData.team_stop_status?.current_fun_points || 0,
          };
        } else {
          throw new Error(result.message || 'Failed to load checklist');
        }
      } catch (e) {
        console.error('Load checklist error', e);
        error.value = e.response?.data?.message || e.message || 'Could not load checklist.';
      } finally {
        loading.value = false;
      }
    }

    function goBack() {
      const raceId = getRaceId();
      if (raceId) {
        router.push(`/app/view/${raceId}`);
      } else {
        router.push('/app');
      }
    }

    function handleSaved(data) {
      console.log('Checklist saved', data);
      // Optionally redirect after save
      // goBack();
    }

    function handleError(err) {
      console.error('Checklist error', err);
    }

    onMounted(async () => {
      // Get IDs from route params or hash
      let raceId = route.params.raceId;
      let stopId = route.params.stopId;
      let teamId = route.params.teamId;
      
      // If not in route params, try to parse from hash
      if (!raceId || !stopId || !teamId) {
        const hashData = parseHashForTeamAndStop();
        if (hashData) {
          teamId = hashData.team;
          stopId = hashData.stop;
        }
      }
      
      // If still missing raceId, try to get from hunt store
      if (!raceId) {
        raceId = getRaceId();
      }
      
      if (!raceId || !stopId || !teamId) {
        error.value = 'Missing required parameters (race ID, stop ID, or team ID)';
        loading.value = false;
        return;
      }
      
      // Initialize hunt if needed
      if (!huntStore.$state.currentHunt?.hunt?.race_id) {
        await huntStore.initHunt(raceId);
      }
      
      await loadChecklist(raceId, stopId, teamId);
    });

    return {
      loading,
      error,
      formData,
      contentPath,
      goBack,
      handleSaved,
      handleError,
    };
  },
};
</script>

<style scoped>
h1 :deep(b) {
  font-weight: 700;
}
h1 :deep(em) {
  font-style: italic;
}
</style>
