<template>
  <client-only>
    <TransitionRoot appear :show="isOpen" as="template">
      <Dialog as="div" class="relative z-50" @close="closeModal">
        <div class="fixed inset-0 overflow-y-auto">
          <div class="min-h-screen px-4 flex items-center justify-center">
            <TransitionChild
              as="template"
              enter="duration-200 ease-out"
              enter-from="opacity-0"
              enter-to="opacity-100"
              leave="duration-150 ease-in"
              leave-from="opacity-100"
              leave-to="opacity-0"
            >
              <DialogOverlay class="fixed inset-0 bg-black/50" />
            </TransitionChild>

            <TransitionChild
              as="template"
              enter="duration-200 ease-out"
              enter-from="opacity-0 scale-95"
              enter-to="opacity-100 scale-100"
              leave="duration-150 ease-in"
              leave-from="opacity-100 scale-100"
              leave-to="opacity-0 scale-95"
            >
              <div
                class="relative inline-block w-full max-w-5xl p-0 my-8 text-left align-middle transition-all transform bg-white rounded-lg shadow-lg max-h-[90vh] overflow-hidden flex flex-col"
                role="dialog"
                aria-modal="true"
                aria-labelledby="stop-team-checklist-title"
              >
                <!-- Header -->
                <div class="modal-header flex items-center justify-between px-5 py-4 border-b border-light-gray flex-shrink-0">
                  <DialogTitle
                    id="stop-team-checklist-title"
                    class="text-lg font-semibold text-gray-900 m-0"
                  >
                    team: <b>{{ teamName || '—' }}</b> adventurelist for stop <em>#{{ stopNumber || '—' }}</em>
                  </DialogTitle>
                  <button
                    type="button"
                    class="close p-1 text-gray-500 hover:text-gray-700 rounded"
                    aria-label="Close"
                    @click="closeModal"
                  >
                    <span class="text-2xl leading-none" aria-hidden="true">&times;</span>
                  </button>
                </div>

                <!-- Body -->
                <div class="modal-body px-5 py-4 overflow-y-auto flex-1">
                  <div v-if="loading" class="flex items-center justify-center py-8 text-medium-gray">
                    Loading…
                  </div>
                  <div v-else-if="loadError" class="py-4 text-red-600">
                    {{ loadError }}
                  </div>
                  <StopTeamChecklistForm
                    v-else-if="parsedFormData"
                    :form-data="parsedFormData"
                    :submit-base-url="contentPath"
                    @saved="handleFormSaved"
                    @error="handleFormError"
                  />
                  <div
                    v-else-if="bodyHtml"
                    class="stop-team-checklist-content prose prose-sm max-w-none"
                    v-html="bodyHtml"
                  />
                </div>
              </div>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </TransitionRoot>
  </client-only>
</template>

<script>
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue';
import {
  Dialog,
  DialogOverlay,
  DialogTitle,
  TransitionRoot,
  TransitionChild,
} from '@headlessui/vue';
import { useHunt } from '@/stores/hunt';
import { useAppUtils } from '@/hooks/app-utils';
import StopTeamChecklistForm from './StopTeamChecklistForm.vue';

export default {
  name: 'StopTeamChecklistModal',
  components: {
    Dialog,
    DialogOverlay,
    DialogTitle,
    TransitionRoot,
    TransitionChild,
    StopTeamChecklistForm,
  },
  props: {
    /** Race/hunt id. If not set, uses current hunt from store. */
    raceId: { type: [String, Number], default: null },
    /** Base path for modal content API, e.g. '/races' or '' for same-origin relative path. */
    contentPath: { type: String, default: '/races' },
  },
  emits: ['close'],
  setup(props, { emit }) {
    const huntStore = useHunt();
    const { $ax } = useAppUtils();
    const isOpen = ref(false);
    const teamId = ref(null);
    const stopId = ref(null);
    const teamName = ref('');
    const stopNumber = ref('');
    const bodyHtml = ref('');
    const loading = ref(false);
    const loadError = ref('');
    const parsedFormData = ref(null);

    function getRaceId() {
      if (props.raceId != null && props.raceId !== '') {
        return String(props.raceId);
      }
      return huntStore.getCurrentId() ? String(huntStore.getCurrentId()) : null;
    }

    function getJsonApiUrl(rid, stop, team) {
      // New API format: /race/stop_team_checklist?race_id=X&stop_id=Y&team_id=Z
      return `/race/stop_team_checklist?race_id=${rid}&stop_id=${stop}&team_id=${team}`;
    }

    function getContentUrl(rid, stop, team) {
      const base = (props.contentPath || '').replace(/\/$/, '');
      const path = base ? `${base}/stop_team_modal_content` : 'stop_team_modal_content';
      return `${path}/${rid}/${stop}/${team}`;
    }

    function parseFormDataFromHtml(html) {
      if (!html || typeof html !== 'string') return null;
      const div = document.createElement('div');
      div.innerHTML = html;
      const form = div.querySelector('form.stop-team-form');
      if (!form) return null;

      const teamName = form.getAttribute('data-team') || '';
      const stopNumber = form.getAttribute('data-stop') || '';
      const maxPointsFun = parseInt(form.getAttribute('data-funpts') || '0', 10);
      const maxPointsAdventure = parseInt(form.getAttribute('data-advpts') || '0', 10);
      const teamId = form.getAttribute('data-tid') || '';
      const raceId = form.getAttribute('data-rid') || '';
      const stopId = form.getAttribute('data-sid') || '';

      // Parse denied reason
      const deniedReasonEl = div.querySelector('.alert-warning em');
      const deniedReason = deniedReasonEl?.textContent?.trim() || '';

      // Parse approval status
      const approvedEl = div.querySelector('.alert-success');
      const vstatus = approvedEl ? 'approved' : 'pending';

      // Parse Instagram
      const instagramLink = div.querySelector('a[href*="instagram.com"]');
      const instagram = instagramLink
        ? instagramLink.getAttribute('href')?.replace(/https?:\/\/(www\.)?instagram\.com\//, '').replace(/\/$/, '') || ''
        : '';

      // Parse checklists from table rows
      const checklists = [];
      const rows = div.querySelectorAll('tbody tr');
      rows.forEach((row) => {
        const itemCell = row.querySelector('td.item');
        if (!itemCell) return;

        const item = itemCell.textContent?.trim() || '';
        const radioInput = row.querySelector('input[type="radio"][name^="checklists"]');
        const checkboxInput = row.querySelector('input[type="checkbox"][name^="overrider"]');
        const input = radioInput || checkboxInput;
        if (!input) return;

        const idMatch = input.getAttribute('name')?.match(/\[(\d+)\]/);
        if (!idMatch) return;
        const id = parseInt(idMatch[1], 10);

        // Check if row has row-ok class (approved)
        const isRowOk = row.classList.contains('row-ok');
        const approvedRadio = row.querySelector('input.inp-approved:checked');
        const deniedRadio = row.querySelector('input.inp-denied:checked');
        const hasDeniedLabel = !!itemCell.querySelector('.label-danger');
        
        const approved = isRowOk || !!approvedRadio;
        const denied = !!deniedRadio || hasDeniedLabel;

        const ptsCell = row.querySelectorAll('td.pts');
        let points_adventure = 0;
        let points_fun = 0;
        
        if (ptsCell[0]) {
          const advText = ptsCell[0].textContent?.trim() || '';
          points_adventure = advText === '—' || advText === '' ? 0 : parseInt(advText, 10);
        }
        if (ptsCell[1]) {
          const funText = ptsCell[1].textContent?.trim() || '';
          points_fun = funText === '—' || funText === '' ? 0 : parseInt(funText, 10);
        }

        // Also try to get from data-pts attribute
        const ptsAttr = input.getAttribute('data-pts');
        if (ptsAttr) {
          const [adv, fun] = ptsAttr.split('-').map((n) => parseInt(n, 10));
          if (!isNaN(adv)) points_adventure = adv;
          if (!isNaN(fun)) points_fun = fun;
        }

        checklists.push({
          id,
          item,
          approved,
          denied,
          points_adventure: isNaN(points_adventure) ? 0 : points_adventure,
          points_fun: isNaN(points_fun) ? 0 : points_fun,
        });
      });

      return {
        teamName,
        stopNumber,
        maxPointsFun,
        maxPointsAdventure,
        teamId,
        raceId,
        stopId,
        deniedReason,
        vstatus,
        instagram,
        checklists,
      };
    }

    function parseTeamAndStopFromHtml(html) {
      const data = parseFormDataFromHtml(html);
      return data ? { team: data.teamName, stop: data.stopNumber } : { team: '', stop: '' };
    }

    async function showModalForStopTeamList(stop, team) {
      const rid = getRaceId();
      if (!rid) {
        loadError.value = 'Race not loaded.';
        bodyHtml.value = '';
        teamName.value = '';
        stopNumber.value = stop;
        isOpen.value = true;
        return;
      }
      loading.value = true;
      loadError.value = '';
      bodyHtml.value = '';
      teamName.value = '';
      stopNumber.value = stop;
      teamId.value = team;
      stopId.value = stop;
      isOpen.value = true;

      // Try JSON API first
      const jsonUrl = getJsonApiUrl(rid, stop, team);
      try {
        const { data: result } = await $ax.get(jsonUrl);
        
        if (result.status === 'success' && result.data) {
          const apiData = result.data;
          
          // Set team name and stop number from API
          teamName.value = apiData.team?.name || team;
          stopNumber.value = apiData.stop?.ordinal || stop;
          
          // Transform API data to form data structure
          parsedFormData.value = {
            teamName: apiData.team?.name || '',
            stopNumber: apiData.stop?.ordinal || '',
            maxPointsFun: apiData.stop?.require_points_fun || 0,
            maxPointsAdventure: apiData.stop?.require_points_adventure || 0,
            teamId: String(apiData.team?.id || team),
            raceId: String(apiData.race?.id || rid),
            stopId: String(apiData.stop?.id || stop),
            deniedReason: apiData.team_stop_status?.denied_reason || '',
            vstatus: apiData.team_stop_status?.vstatus || 'pending',
            instagram: apiData.team_stop_status?.instagram || '',
            checklists: apiData.checklists?.map((c) => ({
              id: c.id,
              item: c.item,
              approved: c.is_approved || false,
              denied: c.is_denied || false,
              points_adventure: c.points_adventure || 0,
              points_fun: c.points_fun || 0,
            })) || [],
            currentAdventurePoints: apiData.team_stop_status?.current_adventure_points || 0,
            currentFunPoints: apiData.team_stop_status?.current_fun_points || 0,
          };
        } else {
          throw new Error(result.message || 'Failed to load checklist');
        }
      } catch (e) {
        console.error('StopTeamChecklistModal JSON API error', e);
        
        // Fallback to HTML endpoint if JSON API fails
        try {
          const url = getContentUrl(rid, stop, team);
          const res = await fetch(url, { credentials: 'same-origin' });
          const ct = await res.text();
          if (!res.ok) {
            loadError.value = e.response?.data?.message || e.message || 'Failed to load content.';
            return;
          }
          const parsed = parseFormDataFromHtml(ct);
          if (parsed) {
            teamName.value = parsed.teamName || team;
            stopNumber.value = parsed.stopNumber || stop;
            parsedFormData.value = parsed;
          } else {
            const { team: tm, stop: st } = parseTeamAndStopFromHtml(ct);
            teamName.value = tm || team;
            stopNumber.value = st || stop;
            bodyHtml.value = ct;
          }
        } catch (htmlError) {
          console.error('StopTeamChecklistModal HTML fallback error', htmlError);
          loadError.value = e.response?.data?.message || e.message || 'Could not load checklist.';
        }
      } finally {
        loading.value = false;
      }
    }

    function closeModal() {
      isOpen.value = false;
      if (typeof window !== 'undefined' && window.history?.replaceState) {
        const uri = window.location.toString();
        if (uri.indexOf('#') > 0) {
          const cleanUri = uri.substring(0, uri.indexOf('#'));
          window.history.replaceState({}, document.title, cleanUri);
        }
      }
      emit('close');
    }

    function checkHashForStop() {
      if (typeof window === 'undefined' || !window.location) return;
      const h = window.location.hash;
      let stop = null;
      let team = null;
      if (h && h.indexOf('#tid-') > -1) {
        const ids = h.split('-');
        // Format: #tid-{teamId}-{stopId}
        // ids[0] = 'tid' (after #)
        // ids[1] = teamId
        // ids[2] = stopId
        if (ids.length >= 3 && ids[2] !== undefined) {
          team = ids[1];
          stop = ids[2];
        }
      }
      if (team && stop) {
        console.log('Opening modal for team:', team, 'stop:', stop);
        showModalForStopTeamList(stop, team);
      }
    }

    function onHashChange() {
      checkHashForStop();
    }

    function handleFormSaved(data) {
      console.log('Form saved', data);
      // Optionally reload or close modal
    }

    function handleFormError(error) {
      console.error('Form error', error);
    }

    // Watch for hunt to be loaded, then check hash
    watch(
      () => huntStore.$state.currentHunt?.hunt?.race_id,
      (raceId) => {
        if (raceId) {
          nextTick(() => {
            checkHashForStop();
          });
        }
      },
      { immediate: true }
    );

    onMounted(() => {
      // Also check hash on mount (in case hunt is already loaded)
      nextTick(() => {
        checkHashForStop();
      });
      if (typeof window !== 'undefined') {
        window.addEventListener('hashchange', onHashChange);
      }
    });

    onUnmounted(() => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('hashchange', onHashChange);
      }
    });

    return {
      isOpen,
      teamName,
      stopNumber,
      bodyHtml,
      loading,
      loadError,
      parsedFormData,
      contentPath: props.contentPath,
      showModalForStopTeamList,
      closeModal,
      handleFormSaved,
      handleFormError,
    };
  },
};
</script>

<style scoped>
.modal-header :deep(b) {
  font-weight: 700;
}
.modal-header :deep(em) {
  font-style: italic;
}
</style>
