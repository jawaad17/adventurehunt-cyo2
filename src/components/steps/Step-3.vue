<template>
<client-only>
	<HeaderLogo />

    <div class="w-10/12 mx-auto py-8">
        <div class="flex flex-col lg:flex-row">
            <div class="w-full lg:w-1/4 2xl:w-1/5">
              <SideBar />
            </div>

            <div class="w-full lg:w-3/4 2xl:w-4/5 lg:pl-20 create-route">
                <div class="py-8 px-5 lg:px-10 bg-white rounded-lg w-full border border-light-gray pb-20">
                    <div class="mb-5">
                        <h1 class="text-2xl font-semibold tracking-tighter">Create Your Route</h1>
                        <p class="text-medium-gray">Drag and drop to create your route.</p>
                    </div>
<!--
                    <div 
                        v-for="(stop, i) in huntStore.$state.wizard.stops" :key="stop.id"
                        class="flex py-3 items-center border-b border-light-gray">
                        <div class="loc-number">{{i + 1}}</div>
                        <div class="pr-5">
                            <p class="text-lg font-semibold tracking-tighter">{{stop.clue}}</p>
                            <p class="text-sm">{{stop.address}}</p>
                        </div>
                        <div class="ml-auto text-dark-gray text-xl"><i class="fas fa-ellipsis-v"></i></div>
                    </div>
-->
                    <draggable v-model="stops" @change="dragUp" :sort="true">
                    <div 
                        v-for="(stop, ctr) in stops" :key="stop.id"
                        class="flex py-3 items-center border-b border-light-gray cursor-pointer">
                        <div class="loc-number">{{ctr + 1}}</div>
                        <div class="pr-5">
                            <p class="text-lg font-semibold tracking-tighter">{{stop.clue}}</p>
                            <p class="text-sm">{{stop.address}}</p>
                            <p class="text-sm mt-2">
                                <span v-if="!stop.nochallenge && stop.challenges.length > 0" class="bg-light-gray p-1">has challenges</span>
                            </p>
                            
                            
                        </div>
                        <div class="ml-auto text-dark-gray text-xl"><i class="fas fa-ellipsis-v"></i></div>
                    </div>
                    </draggable>
                </div>

                <div class="mt-5 ">
                    <a :href="`/app/view/${id}/2/b`" class="btn-link btn">&laquo; Back</a>
                    
                    <a href="javascript:;" :class="`float-right btn ${allowNext ? 'btn-primary': ''}`" @click="goToStep4()">Create Route and Go to Next Step</a>
                    <a 
                        href="javascript:;" 
                        @click="goToStep4(true)"
                        class="btn btn-transparent mr-4 float-right hidden">Save for now</a>

                </div>
            </div>
        </div>

        <p class="copyright">
            Copyright {{ new Date().getFullYear() }}. Adventure Hunt. All Rights Reserved.
        </p>
    </div>
</client-only>
</template>

<script>
import { ref } from 'vue'
import { Popover, PopoverButton, PopoverPanel, RadioGroup, RadioGroupLabel, RadioGroupOption, } from '@headlessui/vue'
import { Field, useForm } from 'vee-validate'
import SideBar from '@/components/steps/SideBar.vue';
import { useHunt } from '@/stores/hunt';
import { VueDraggableNext } from 'vue-draggable-next'
import { useRouter } from 'vue-router';
import HeaderLogo from '@/components/steps/HeaderLogo.vue';
export default {
    name: "Step-3",
    components: {
        draggable: VueDraggableNext,
        HeaderLogo,
        SideBar,
        Popover, 
        PopoverButton,
        PopoverPanel, 
        Field,
        RadioGroup,
        RadioGroupLabel,
        RadioGroupOption
    },

    setup() {
        const huntStore = useHunt();
        const router = useRouter();
        console.log('hunt is ', huntStore.$state)
        const saveForNow = ref(false);

        var stops = ref([...[], ...huntStore.$state.wizard.stops])
        var allowNext = ref(true);

        function sendStopsToApi () {
            var nstops = [];
            var i = 0;
            stops.value.forEach((s) => {
                s.index = i;
                nstops.push(s);
                i++;
            });
            var last = nstops[nstops.length - 1];
            if (!last.nochallenge && last.challenges.length > 0) {

                alert(`The last Stop can not have challenge(s).`);
                                allowNext.value = false;
                return true;
            } else {
                allowNext.value = true;
            }
            console.log('NNNNN', nstops)
            return huntStore.syncWizardPicked({stops: nstops, reorder: true});
        }
        function dragUp(d, ss) {
            sendStopsToApi();
        }

        function goToStep4(goHome) {

            var ok = sendStopsToApi();
            if (allowNext.value === false) return;
            if (!ok) return alert('Unable to sync at this time. Please try again.')



            const id = huntStore.getCurrentId();
            let url = `/app/view/${id}/4`;
            if (goHome) url = `/app`;

            router.push(url);
        }
        const id = huntStore.getCurrentId();

        const huntStatus = huntStore.$state.currentHunt?.hunt.my_status;

        if (huntStatus == 'steps_completed') {
            location.href = `/app/view/${id}/2/b`;
        }

        return {
            saveForNow,
            huntStore, stops, dragUp, goToStep4, id, allowNext
        }
    },
}
</script>