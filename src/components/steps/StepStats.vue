<template>
<client-only>
    <HeaderLogo />

    <div class="w-10/12 mx-auto py-8">
        <div class="flex flex-col lg:flex-row">
            <div class="w-full lg:w-1/3 2xl:w-2/5">
                <div class="py-8 px-4  bg-white rounded-lg w-full border border-light-gray pb-20">
                    <h1 class="text-2xl font-semibold tracking-tighter">{{hunt.title}}</h1>
                    <div class="p-5 px-0 xborder my-1 rounded" style=""
                                v-for="(t, idx) in teamLib.store.teamsData.teams" :key="idx"
                            >
                                <h5 class="mb-5 text-md clear-both">
                                    
                                    <span><img src="@/assets/images/icon-group.svg" style="height:20px; display: inline;" alt=""> Team</span>: <strong>{{t.team.team_name}}</strong><br>
                                    <span><img src="@/assets/images/icon-instagram.svg" style="width:20px; display: inline;"  alt=""> Insta</span>: <strong>{{t.team.instagram}}</strong>

                                
                                </h5>
                                
                                <div>
                                    <span style="display:inline-block;" 
                                     class="border rounded mr-3 p-2"
                                     v-for="(p, pid) in t.players" :key="pid">
                                        <img src="@/assets/images/icon-shield-user-line.svg" style="height:20px; display: inline;" alt=""> {{p.full_name}}
                                    </span>
                                </div>

                                <hr class="mt-10 -mb-5">
                            </div>
                </div>
            </div>

            <div class="w-full lg:w-2/3 2xl:w-3/5 lg:pl-20">
                <div class="py-8 px-5 lg:px-10 bg-white rounded-lg w-full border border-light-gray pb-20">
                    <div class="mb-5">
                        <h1 class="text-2xl font-semibold tracking-tighter">Hunt Activity Logs</h1>
                        <p class="text-medium-gray mb-5"></p>

                        <p v-if="isLoading">Loading...</p>
                        <div class="p-5 pt-3 border my-1 rounded"
                            v-for="(log, idx) in logs" :key="log.id">
                            <h4 class="font-semibold">event: {{log.event_name}}</h4>
                            <p v-if="log.team_name">
                                <span><img src="@/assets/images/icon-group.svg" style="height:16px; display: inline;" alt=""> Team</span>:
                                <strong>{{log.team_name}}</strong><br>
                                    
                                
                            </p>
                            <p>
                                <img src="@/assets/images/icon-shield-user-line.svg" style="height:16px; display: inline;" alt=""> 
                                Player:
                                <strong class="font-semibold">{{log.first_name}} {{log.last_name}}</strong>
                            </p>

                            <p>
                                <i class="far fa-calendar"></i> Logged on: {{log.created}}
                            </p>
                        </div>
                        
                    </div>

                    <div class="w-full">
                        
                    </div>
                    
                </div>

                <div class="mt-5 text-left">
                    
                </div>
            </div>
        </div>

        <p class="copyright">
            Copyright {{ new Date().getFullYear() }}. Adventure Hunt. All Rights Reserved.
        </p>
    </div>


</client-only>
</template>
<style>
.red {
        filter: invert(13%) sepia(94%) saturate(7466%) hue-rotate(0deg) brightness(94%) contrast(115%);
    }
.gray {
    filter: invert(83%) sepia(57%) saturate(1%) hue-rotate(8deg) brightness(90%) contrast(87%);
}
</style>
<script>
import { ref, onMounted } from 'vue'
import { Popover, PopoverButton, PopoverPanel, RadioGroup, RadioGroupLabel, RadioGroupOption, 
        TransitionRoot,
        TransitionChild,
        Dialog,
        DialogOverlay,
        DialogTitle, 
} from '@headlessui/vue'
import { Field, useForm } from 'vee-validate'
import HeaderLogo from '@/components/steps/HeaderLogo.vue';
import { playerLib } from '@/hooks/app/players';
import { teamLib } from '@/hooks/app/teams';
import Btn from '@/components/Btn.vue';
import { useHunt } from '@/stores/hunt';

export default {
    name: "Step-5",
    components: {
        Btn,
        HeaderLogo,
        Popover, 
        PopoverButton,
        PopoverPanel, 
        Field,
        RadioGroup,
        RadioGroupLabel,
        RadioGroupOption,
        TransitionRoot,
        TransitionChild,
        Dialog,
        DialogOverlay,
        DialogTitle,
    },

    setup() {
        const showUpload = ref(false);

        const isLoading = ref(false);
        const logs = ref([]);
        const lastLogId = ref(null);
        const myhunt = useHunt();

        async function setLogs(id) {
            isLoading.value = true;

            //const data = await myhunt.getLogs(id); //implement lastLogId later
            const data = await myhunt.getLogs();
             logs.value = data.logs;
             isLoading.value = false;
             const lastid = data.logs[0].id;
             lastLogId.value = lastid;
        }

        onMounted(async () => {
            console.log('~!~ mounted')
            playerLib.init();
            await teamLib.init();
            await setLogs(lastLogId.value);
        })

        const hunt = playerLib.huntStore.$state.currentHunt.hunt;
        const huntIsFinalized = (hunt.my_status == 'steps_completed') ? true : false;
        console.log('players', playerLib.store.players)
        console.log('hunt', hunt)
        const baseurl = `/app/view/${hunt.race_id}/`;

        console.log('tplayers', teamLib.store.teamsData)

        const mapEvents = {
            "services/race/view": "App usage"
        }

        
        return {
            logs, mapEvents,
            hunt,
            
            playerLib, showUpload,  isLoading, huntIsFinalized,
            baseurl,
            
            teamLib
        }
    },
}
</script>