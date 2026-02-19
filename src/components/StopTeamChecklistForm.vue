<template>
  <form
    v-if="formData"
    class="stop-team-form"
    @submit.prevent="handleSubmit"
    :data-team="formData.teamName"
    :data-stop="formData.stopNumber"
    :data-funpts="formData.maxPointsFun"
    :data-advpts="formData.maxPointsAdventure"
    :data-tid="formData.teamId"
    :data-rid="formData.raceId"
    :data-sid="formData.stopId"
  >
    <!-- Denied Reason Alert -->
    <div v-if="formData.deniedReason" class="alert alert-warning mb-4">
      Last Denied Reason: <em>{{ formData.deniedReason }}</em>
    </div>

    <!-- Already Approved Alert -->
    <div v-if="formData.vstatus === 'approved'" class="alert alert-success mb-4">
      <div class="flex items-center justify-between">
        <span>This Team's Adventure Lists is already <strong>approved</strong> for this stop.</span>
        <button
          type="button"
          class="btn btn-danger btn-xxs"
          title="Reset will allow you to approve or deny the checklist below."
          @click="handleReset"
        >
          Reset Status?
        </button>
      </div>
    </div>

    <input type="hidden" name="team_id" :value="formData.teamId" />
    <input type="hidden" name="race_id" :value="formData.raceId" />
    <input type="hidden" name="stop_id" :value="formData.stopId" />

    <table class="table table-striped w-full border-collapse">
      <thead>
        <tr>
          <th class="w-1/5 min-w-[160px]">
            Admin
            <a href="javascript:;" class="overrider text-blue-600 hover:underline ml-2" @click.prevent="toggleOverride">
              override?
            </a>
          </th>
          <th>Status</th>
          <th class="w-3/5">Task</th>
          <th class="min-w-[60px] w-[5%] text-center text-xs">Adventure Pts</th>
          <th class="min-w-[60px] w-[5%] text-center text-xs">Fun Pts</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(check, idx) in checklists"
          :key="check.id"
          :class="{
            'row-ok': check.approved,
            'not-done': !check.approved,
          }"
        >
          <td class="admin-approval" :data-team="formData.teamId">
            <template v-if="check.approved && formData.vstatus !== 'approved'">
              <label class="inline-flex items-center mr-4">
                <input
                  type="radio"
                  :name="`checklists[${check.id}]`"
                  value="APPROVED"
                  :checked="check.approved && !check.denied"
                  class="chk inp-approved mr-1"
                  :data-pts="`${check.points_adventure}-${check.points_fun}`"
                  @change="handleChecklistChange(check.id, 'APPROVED')"
                />
                Approve
              </label>
              <label class="inline-flex items-center">
                <input
                  type="radio"
                  :name="`checklists[${check.id}]`"
                  value="DENIED"
                  :checked="check.denied"
                  class="inp-denied mr-1"
                  :data-pts="`${check.points_adventure}-${check.points_fun}`"
                  @change="handleChecklistChange(check.id, 'DENIED')"
                />
                Deny
              </label>
            </template>
            <template v-else-if="!check.approved && formData.vstatus !== 'approved'">
              <span class="ov-check" :class="{ hidden: !showOverride }">
                <label class="inline-flex items-center">
                  <input
                    type="checkbox"
                    :name="`overrider[${check.id}]`"
                    :data-check="check.id"
                    :data-pts="`${check.points_adventure}-${check.points_fun}`"
                    v-model="check.overrideChecked"
                    @change="computePoints"
                  />
                  done
                </label>
              </span>
            </template>
            <span v-else-if="formData.vstatus === 'approved'">
              Approved
            </span>
          </td>
          <td :class="check.approved ? 'text-success' : 'text-warning'">
            <i :class="check.approved ? 'fas fa-check' : 'fas fa-times'"></i>
          </td>
          <td class="item">
            {{ check.item }}
            <span v-if="check.approved" class="label label-success ml-2">request</span>
            <span v-if="check.denied" class="label label-danger ml-2">previously denied</span>
          </td>
          <td class="pts pts-adv text-center font-bold">
            {{ check.points_adventure > 0 ? check.points_adventure : '—' }}
          </td>
          <td class="pts pts-fun text-center font-bold">
            {{ check.points_fun > 0 ? check.points_fun : '—' }}
          </td>
        </tr>

        <!-- Total Points Row -->
        <tr class="font-bold">
          <td colspan="3">
            Team Instagram:
            <strong>
              <a
                :href="`https://www.instagram.com/${formData.instagram}`"
                target="_blank"
                class="text-blue-600 hover:underline"
              >
                {{ formData.instagram }}
              </a>
            </strong>
            <span class="float-right">Total Points Earned:</span>
          </td>
          <td class="text-xs text-center total-adv-points" :data-pts="baseAdventurePoints">
            <span class="base">{{ baseAdventurePoints }}</span>
            <span class="computed">{{ overrideAdventurePoints > 0 ? ` (+${overrideAdventurePoints})` : '' }}</span>
          </td>
          <td class="text-xs text-center total-fun-points" :data-pts="baseFunPoints">
            <span class="base">{{ baseFunPoints }}</span>
            <span class="computed">{{ overrideFunPoints > 0 ? ` (+${overrideFunPoints})` : '' }}</span>
          </td>
        </tr>

        <!-- Denied Reason Row -->
        <tr v-if="hasDeniedItems" class="denied-reason-cont">
          <td colspan="3">
            Reason:
            <input
              type="text"
              name="denied_reason"
              v-model="deniedReason"
              class="form-control inline-block w-4/5"
            />
          </td>
          <td colspan="2">
            <button type="submit" class="btn btn-danger btn-xx" name="denied" @click.prevent="handleDeny">
              Update List
            </button>
          </td>
        </tr>

        <!-- Approve/Deny Actions Row -->
        <tr v-if="formData.vstatus !== 'approved' && hasApprovedItems" class="approve-cont">
          <td colspan="3">
            <button
              v-if="canApprove"
              type="submit"
              class="btn btn-success btn-xs mr-2"
              name="approved"
              @click.prevent="handleApprove"
            >
              Approve List
            </button>
            <button
              type="button"
              class="btn btn-danger btn-xs stop-deny-all"
              :data-team="formData.teamId"
              @click="handleDenyAll"
            >
              Deny All
            </button>
          </td>
          <td colspan="2"></td>
        </tr>
      </tbody>
    </table>

    <!-- Override Actions -->
    <div v-if="showOverrideActions" class="actions-complete mt-4">
      <button type="button" class="btn btn-success mr-2" @click="handleSaveOverrides(false)">
        Save Overrides
      </button>
      <button type="button" class="btn btn-danger saveapprove" @click="handleSaveOverrides(true)">
        Save Overrides and Approved
      </button>
    </div>
  </form>
</template>

<script>
import { ref, computed, watch } from 'vue';
import { useAppUtils } from '@/hooks/app-utils';

export default {
  name: 'StopTeamChecklistForm',
  props: {
    /** Parsed form data from HTML */
    formData: {
      type: Object,
      default: null,
    },
    /** Base URL for form submission */
    submitBaseUrl: {
      type: String,
      default: '/races',
    },
  },
  emits: ['saved', 'error'],
  setup(props, { emit }) {
    const { $ax } = useAppUtils();
    const showOverride = ref(false);
    const deniedReason = ref('');
    const overrideAdventurePoints = ref(0);
    const overrideFunPoints = ref(0);
    const isSubmitting = ref(false);

    const checklists = ref([]);

    watch(
      () => props.formData,
      (newData) => {
        if (newData && newData.checklists) {
          checklists.value = newData.checklists.map((c) => ({
            ...c,
            overrideChecked: false,
          }));
          deniedReason.value = newData.deniedReason || '';
        }
      },
      { immediate: true }
    );

    const baseAdventurePoints = computed(() => {
      if (props.formData?.currentAdventurePoints !== undefined) {
        return props.formData.currentAdventurePoints;
      }
      return checklists.value
        .filter((c) => c.approved && !c.denied)
        .reduce((sum, c) => sum + (c.points_adventure || 0), 0);
    });

    const baseFunPoints = computed(() => {
      if (props.formData?.currentFunPoints !== undefined) {
        return props.formData.currentFunPoints;
      }
      return checklists.value
        .filter((c) => c.approved && !c.denied)
        .reduce((sum, c) => sum + (c.points_fun || 0), 0);
    });

    const hasApprovedItems = computed(() => {
      return checklists.value.some((c) => c.approved);
    });

    const hasDeniedItems = computed(() => {
      return checklists.value.some((c) => c.denied);
    });

    const canApprove = computed(() => {
      if (!props.formData) return false;
      return (
        baseAdventurePoints.value >= props.formData.maxPointsAdventure &&
        baseFunPoints.value >= props.formData.maxPointsFun
      );
    });

    const showOverrideActions = computed(() => {
      return showOverride.value && (overrideAdventurePoints.value > 0 || overrideFunPoints.value > 0);
    });

    function toggleOverride() {
      showOverride.value = !showOverride.value;
      if (!showOverride.value) {
        checklists.value.forEach((c) => {
          c.overrideChecked = false;
        });
        computePoints();
      }
    }

    function handleChecklistChange(checkId, status) {
      const check = checklists.value.find((c) => c.id === checkId);
      if (check) {
        if (status === 'APPROVED') {
          check.approved = true;
          check.denied = false;
        } else if (status === 'DENIED') {
          check.approved = true;
          check.denied = true;
        }
        // Trigger reactivity update for computed points
        checklists.value = [...checklists.value];
      }
    }

    function handleDenyAll() {
      checklists.value.forEach((check) => {
        if (check.approved) {
          check.denied = true;
        }
      });
    }

    function computePoints() {
      overrideAdventurePoints.value = 0;
      overrideFunPoints.value = 0;
      const checkedOverrides = checklists.value.filter((c) => c.overrideChecked);
      checkedOverrides.forEach((c) => {
        overrideAdventurePoints.value += c.points_adventure || 0;
        overrideFunPoints.value += c.points_fun || 0;
      });
    }

    function buildSavePayload(action) {
      const checklistsObj = {};
      checklists.value.forEach((check) => {
        if (check.approved) {
          checklistsObj[check.id] = check.denied ? 'DENIED' : 'APPROVED';
        }
      });
      const payload = {
        team_id: parseInt(props.formData.teamId, 10),
        race_id: parseInt(props.formData.raceId, 10),
        stop_id: parseInt(props.formData.stopId, 10),
        checklists: checklistsObj,
      };
      if (action === 'approved') {
        payload.approved = 'Approve List';
      } else if (action === 'denied') {
        payload.denied = 'Update List';
        payload.denied_reason = deniedReason.value;
      } else if (action === 'reset') {
        payload.reset = 'Reset Status?';
      }
      return payload;
    }

    async function handleSubmit(e) {
      e.preventDefault();
      await submitForm(buildSavePayload(null));
    }

    async function handleApprove() {
      await submitForm(buildSavePayload('approved'));
    }

    async function handleDeny() {
      if (!deniedReason.value.trim()) {
        alert('Please provide a reason for denial');
        return;
      }
      await submitForm(buildSavePayload('denied'));
    }

    async function handleReset() {
      await submitForm(buildSavePayload('reset'));
    }

    async function handleSaveOverrides(approve) {
      const overrideData = {
        tid: parseInt(props.formData.teamId, 10),
        rid: parseInt(props.formData.raceId, 10),
        sid: parseInt(props.formData.stopId, 10),
        advpts: props.formData.maxPointsAdventure,
        funpts: props.formData.maxPointsFun,
        adv_pts: overrideAdventurePoints.value,
        fun_pts: overrideFunPoints.value,
        checklists: checklists.value.filter((c) => c.overrideChecked).map((c) => c.id),
        vstatus: approve ? 'approved' : 'pending',
      };

      try {
        isSubmitting.value = true;
        const base = props.submitBaseUrl.replace(/\/$/, '');
        const url = base ? `${base}/save_stopah_overrides` : 'save_stopah_overrides';
        const { data } = await $ax.post(url, overrideData);
        if (data.status === 'success') {
          alert('Override Saved.');
          emit('saved', data);
          if (typeof window !== 'undefined') {
            window.location.reload();
          }
        } else {
          alert(data.message || 'Unable to update, please try again later.');
          emit('error', data);
        }
      } catch (e) {
        console.error('Save override error', e);
        const errorMsg = e.response?.data?.message || e.message || 'Unable to update, please try again later.';
        alert(errorMsg);
        emit('error', e);
      } finally {
        isSubmitting.value = false;
      }
    }

    async function submitForm(payload) {
      try {
        isSubmitting.value = true;
        const base = props.submitBaseUrl.replace(/\/$/, '');
        const url = base ? `${base}/save_stop_teamlist` : 'save_stop_teamlist';
        // Send JSON body like my_hunt/sync (Content-Type: application/json)
        const { data } = await $ax.post(url, payload);
        
        if (data.status === 'success' || data.message) {
          alert(data.message || 'Checklist updated successfully.');
          emit('saved', data);
          if (typeof window !== 'undefined') {
            window.location.reload();
          }
        } else {
          alert(data.message || 'Unable to save, please try again later.');
          emit('error', data);
        }
      } catch (e) {
        console.error('Submit error', e);
        const errorMsg = e.response?.data?.message || e.message || 'Unable to save, please try again later.';
        alert(errorMsg);
        emit('error', e);
      } finally {
        isSubmitting.value = false;
      }
    }

    return {
      showOverride,
      deniedReason,
      checklists,
      baseAdventurePoints,
      baseFunPoints,
      overrideAdventurePoints,
      overrideFunPoints,
      hasApprovedItems,
      hasDeniedItems,
      canApprove,
      showOverrideActions,
      isSubmitting,
      toggleOverride,
      handleChecklistChange,
      handleDenyAll,
      computePoints,
      handleSubmit,
      handleApprove,
      handleDeny,
      handleReset,
      handleSaveOverrides,
    };
  },
};
</script>

<style scoped>
.table {
  @apply w-full border-collapse;
}
.table thead th {
  @apply border-b border-light-gray px-3 py-2 text-left font-semibold;
}
.table tbody td {
  @apply border-b border-light-gray px-3 py-2;
}
.row-ok {
  background-color: #f0f9f0;
}
.not-done {
  background-color: #f9f9f9;
}
.label {
  @apply inline-block px-2 py-1 text-xs font-normal rounded;
}
.label-success {
  background-color: #28a745;
  color: white;
}
.label-danger {
  background-color: #dc3d3d;
  color: white;
}
.alert {
  @apply p-3 rounded mb-4;
}
.alert-warning {
  background-color: #fff3cd;
  border: 1px solid #ffc107;
  color: #856404;
}
.alert-success {
  background-color: #d4edda;
  border: 1px solid #28a745;
  color: #155724;
}
.text-success {
  color: #28a745;
}
.text-warning {
  color: #ffc107;
}
.btn {
  @apply px-4 py-2 rounded font-medium cursor-pointer border;
}
.btn-success {
  background-color: #28a745;
  color: white;
  border-color: #28a745;
}
.btn-success:hover {
  background-color: #218838;
  border-color: #1e7e34;
}
.btn-danger {
  background-color: #dc3d3d;
  color: white;
  border-color: #dc3d3d;
}
.btn-danger:hover {
  background-color: #c02e2e;
  border-color: #b02a2a;
}
.btn-xs {
  @apply px-2 py-1 text-xs;
}
.btn-xx {
  @apply px-2 py-1 text-xs;
}
.btn-xxs {
  @apply px-1 py-0.5 text-xs;
}
.form-control {
  @apply border border-light-gray rounded px-3 py-2;
}
</style>
