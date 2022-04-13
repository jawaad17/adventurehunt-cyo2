<template>
<client-only>
    <HeaderLogo />

    <div class="w-10/12 mx-auto py-8">
        <div class="flex flex-col lg:flex-row">
            <div class="w-full lg:w-1/4 2xl:w-1/5">
                <div class="steps">
                    <ul>
                        <div class="step-line" style="height: 80%;"></div>
                        <li class="active">
                            <Popover class="relative">
                            <h3>
                                <a :href="baseurl + '1'">Update Your Hunt (event) Info</a>
                                <PopoverButton><i class="fas fa-info-circle"></i></PopoverButton></h3>

                            <transition
                                enter-active-class="transition duration-200 ease-out"
                                enter-from-class="translate-y-1 opacity-0"
                                enter-to-class="translate-y-0 opacity-100"
                                leave-active-class="transition duration-150 ease-in"
                                leave-from-class="translate-y-0 opacity-100"
                                leave-to-class="translate-y-1 opacity-0"
                            >
                                <PopoverPanel class="tooltip">
                                    <p>Name your Hunt, choose start date & time, set Hunt password</p>
                                </PopoverPanel>
                            </transition>
                            </Popover>
                        </li>

                        <li class="active">
                            <Popover class="relative">
                            <h3>
                                <a :href="baseurl + '2/b'">View Hunt Stops & Clues</a>
                                <PopoverButton><i class="fas fa-info-circle"></i></PopoverButton></h3>

                            <transition
                                enter-active-class="transition duration-200 ease-out"
                                enter-from-class="translate-y-1 opacity-0"
                                enter-to-class="translate-y-0 opacity-100"
                                leave-active-class="transition duration-150 ease-in"
                                leave-from-class="translate-y-0 opacity-100"
                                leave-to-class="translate-y-1 opacity-0"
                            >
                                <PopoverPanel class="tooltip">
                                    <p>We offer thousands of existing stops and clues plus plenty of tips to guide you to create your own</p>
                                </PopoverPanel>
                            </transition>
                            </Popover>
                        </li>

                        <li class="active">
                            <Popover class="relative">
                            <h3>
                                <a :href="baseurl + '2/b'">View Stop Challenges</a>
                                <PopoverButton><i class="fas fa-info-circle"></i></PopoverButton></h3>

                            <transition
                                enter-active-class="transition duration-200 ease-out"
                                enter-from-class="translate-y-1 opacity-0"
                                enter-to-class="translate-y-0 opacity-100"
                                leave-active-class="transition duration-150 ease-in"
                                leave-from-class="translate-y-0 opacity-100"
                                leave-to-class="translate-y-1 opacity-0"
                            >
                                <PopoverPanel class="tooltip">
                                    <p>We have over 100 to choose from, or you can add your own</p>
                                </PopoverPanel>
                            </transition>
                            </Popover>
                        </li>

                        <li class="active">
                            <Popover class="relative">
                            <h3>Test Your Hunt<PopoverButton><i class="fas fa-info-circle"></i></PopoverButton></h3>

                            <transition
                                enter-active-class="transition duration-200 ease-out"
                                enter-from-class="translate-y-1 opacity-0"
                                enter-to-class="translate-y-0 opacity-100"
                                leave-active-class="transition duration-150 ease-in"
                                leave-from-class="translate-y-0 opacity-100"
                                leave-to-class="translate-y-1 opacity-0"
                            >
                                <PopoverPanel class="tooltip">
                                    <p>Before releasing your Hunt live to your group, you are required to test it.</p>
                                </PopoverPanel>
                            </transition>
                            </Popover>
                        </li>

                        <li class="active">
                            <Popover class="relative">
                            <h3><a :href="baseurl + '5'">Setup Members & Teams</a><PopoverButton><i class="fas fa-info-circle"></i></PopoverButton></h3>

                            <transition
                                enter-active-class="transition duration-200 ease-out"
                                enter-from-class="translate-y-1 opacity-0"
                                enter-to-class="translate-y-0 opacity-100"
                                leave-active-class="transition duration-150 ease-in"
                                leave-from-class="translate-y-0 opacity-100"
                                leave-to-class="translate-y-1 opacity-0"
                            >
                                <PopoverPanel class="tooltip">
                                    <p>Add members and create Teams</p>
                                </PopoverPanel>
                            </transition>
                            </Popover>
                        </li>
                    </ul>
                </div>
            </div>

            <div class="w-full lg:w-3/4 2xl:w-4/5 lg:pl-20">
                <div class="py-8 px-5 lg:px-10 bg-white rounded-lg w-full border border-light-gray pb-20" style="min-height: 480px;">
                    <div class="mb-5">
                        <h1 class="text-2xl font-semibold tracking-tighter">Setup Teams</h1>
                        <p class="text-medium-gray mb-5">Create and Manage Teams for your Hunt players
                            
                            
                            <Popover class="inline">
                            
                                
                                <PopoverButton>

                                    <span class="text-black font-semibold">
                                ({{teamLib?.store?.teamsData?.available_players?.length}} player(s) not in a team.)
                            </span>
                                </PopoverButton>

                            <transition
                                enter-active-class="transition duration-200 ease-out"
                                enter-from-class="translate-y-1 opacity-0"
                                enter-to-class="translate-y-0 opacity-100"
                                leave-active-class="transition duration-150 ease-in"
                                leave-from-class="translate-y-0 opacity-100"
                                leave-to-class="translate-y-1 opacity-0"
                            >
                                <PopoverPanel class="tooltip p-5 border m-1 rounded">
                                    <strong class="text-black mb-4 block">Player(s) not in a team.</strong>
                                    <p v-for="(player, idx) in teamLib.store.teamsData.available_players" 
                            :key="idx" :value="player.id" class="text-gray-800 mb-2">
                            <img class="gray" src="@/assets/images/icon-user-line.svg" style="height:20px; display: inline;" alt=""> {{player.full_name}}: {{player.email}}
                            </p>
                                </PopoverPanel>
                            </transition>
                            </Popover>
                        </p>
                    </div>

                    <div class="w-full clear-both">
                        <div class="gap-8">
                            <div class="p-5 border m-1 rounded" style="float:left; width: 48%"
                                v-for="(t, idx) in teamLib.store.teamsData.teams" :key="idx"
                            >
                                <h5 class="mb-5 text-lg clear-both">
                                    <a style="float:right;" href="#" 
                                    class="text-red" 
                                    :title="`Update Team ${t.team.team_name}`"
                                    @click="openModalEditTeam(t)">
                                        <img class="red" src="@/assets/images/icon-pencil-line.svg" style="height:18px; display: inline;" alt="">
                                    </a>

                                    <img src="@/assets/images/icon-group.svg" style="height:24px; display: inline;" alt=""> Team: <strong>{{t.team.team_name}}</strong><br>
                                    <img src="@/assets/images/icon-instagram.svg" style="width:24px; display: inline;"  alt=""> Insta: <strong>{{t.team.instagram}}</strong>

                                
                                </h5>
                                
                                <div>
                                    <span style="display:inline-block;" 
                                     class="border mr-3 p-3"
                                     v-for="(p, pid) in t.players" :key="pid">
                                        <img src="@/assets/images/icon-shield-user-line.svg" style="height:20px; display: inline;" alt=""> {{p.full_name}}
                                    </span>
                                </div>

                                
                            </div>
                        </div>

                        <div style="clear: both;">&nbsp;</div>
                    </div>
                    <div style="clear: both;">&nbsp;</div>
                    <div 
                        v-if="teamLib?.store?.teamsData?.available_players?.length > 0"
                        class="w-full clear-both pt-4">
                         <Btn type="button" @click="openModalAddPlayer" class="btn btn-primary">
                       
                        Create Team

                        </Btn>

                    </div>
                </div>

                <div class="mt-5 text-left">
                    <a :href="`${baseurl}5`" class="btn btn-link">
                        <i class="fas fa-arrow-left mr-5"></i>
                        Back to Members


                        </a>
                      <!--  
                    <Btn type="button" :isLoading="isLoading" @click="save" class="btn btn-primary">
                        <span v-if="huntIsFinalized">Save Hunt Members</span>
                        <span v-else>Save and Finalize Hunt</span>


                        </Btn>
                        -->
                </div>
            </div>
        </div>

        <p class="copyright">
            Copyright 2021. Adventure Hunt. All Rights Reserved.
        </p>
    </div>


    <TransitionRoot appear :show="isOpenAddPlayer" as="template">
        <Dialog as="div" @close="closeModalAddPlayer">
        <div class="fixed inset-0 z-10 overflow-y-auto">
            <div class="min-h-screen px-4 text-center">
            <TransitionChild
                as="template"
                enter="duration-300 ease-out"
                enter-from="opacity-0"
                enter-to="opacity-100"
                leave="duration-200 ease-in"
                leave-from="opacity-100"
                leave-to="opacity-0"
            >
                <DialogOverlay class="fixed inset-0 bg-dark-gray opacity-70" />
            </TransitionChild>

            <span class="inline-block h-screen align-middle" aria-hidden="true">
                &#8203;
            </span>

            <TransitionChild
                as="template"
                enter="duration-300 ease-out"
                enter-from="opacity-0 scale-95"
                enter-to="opacity-100 scale-100"
                leave="duration-200 ease-in"
                leave-from="opacity-100 scale-100"
                leave-to="opacity-0 scale-95"
            >
                <div
                class="inline-block w-full max-w-screen-md p-6 my-8 text-left align-middle transition-all transform bg-white shadow-default"
                >
                <a href="#" @click="closeModalAddPlayer" class="text-white absolute -top-7 right-0">
                    <img src="@/assets/images/icon-close.svg" alt="">
                </a>

                <DialogTitle
                    as="h3"
                    class="text-xl text-brand-red font-semibold tracking-tighter leading-6 text-center mb-8"
                >
                    Create New Team
                </DialogTitle>

                <div class="challenge-categories flex flex-wrap items-center justify-center gap-4">
                    
                    <div class="flex flex-col lg:flex-row gap-8 mb-5">
                            <div class="w-full lg:w-1/2">
                                <div class="form-group">
                                    <label for="teamName">Team Name</label>
                                    <Field type="text" v-model="team" name="teamName" class="form-control" />
                                    <small></small>
                                </div>
                            </div>

                            <div class="w-full lg:w-1/2">
                                <div class="form-group">
                                    <label for="teamInstagram">Instagram</label>
                                    <Field type="text" v-model="instagram"  name="teamInstagram" class="form-control" />
                                </div>
                            </div>
                        </div>

                   
                </div>
                <div class="form-group mb-10" style="clear: both;">
                    <label style="clear: both; display: block;">Team Players</label>
                    <div class="gap-8">
                            <div class="p-2 border-2 m-1" style="float:left; width: 48%"
                                v-for="(p, idx) in teamLib.store.pickedPlayers" :key="idx"
                            >
                                {{p.full_name}}

                                <a href="#" title="remove player" @click="teamLib.removePlayer(p.id)" class="" style="float:right;">
                                    x
                                </a>
                            </div>
                        </div>
                    
                </div>

                <div class="form-group clear-both">
                    <label style="clear: both; display: block;">Pick Players</label>
                    <button v-if="pickedPlayer"
                    style="float:right; margin-top: 10px"
                    type="button"
                    class="btn btn-primary"
                    @click="teamLib.addPlayer(pickedPlayer); pickedPlayer = ''"
                    >
                    Add
                    </button>
                    <Field as="select" v-model="pickedPlayer" name="players" class="form-control" style="width: 80%; float: left;">
                        <option value=""></option>
                        <option v-for="(player, idx) in teamLib.store.teamsData.available_players" 
                            :key="idx" :value="player.id">
                            {{player.full_name}}: {{player.email}}
                            </option>
                        
                    </Field>
                    
                </div>
                <div class="mt-4 text-center clear-both pt-10">
                    <button
                    type="button"
                    class="btn btn-primary"
                    @click="saveTeam(team, instagram)"
                    
                    >
                    Create Team
                    </button>
                </div>
                </div>
            </TransitionChild>
            </div>
        </div>
        </Dialog>
    </TransitionRoot>


    <TransitionRoot appear :show="isOpenEditTeam" as="template">
        <Dialog as="div" @close="closeModalEditTeam">
        <div class="fixed inset-0 z-10 overflow-y-auto">
            <div class="min-h-screen px-4 text-center">
            <TransitionChild
                as="template"
                enter="duration-300 ease-out"
                enter-from="opacity-0"
                enter-to="opacity-100"
                leave="duration-200 ease-in"
                leave-from="opacity-100"
                leave-to="opacity-0"
            >
                <DialogOverlay class="fixed inset-0 bg-dark-gray opacity-70" />
            </TransitionChild>

            <span class="inline-block h-screen align-middle" aria-hidden="true">
                &#8203;
            </span>

            <TransitionChild
                as="template"
                enter="duration-300 ease-out"
                enter-from="opacity-0 scale-95"
                enter-to="opacity-100 scale-100"
                leave="duration-200 ease-in"
                leave-from="opacity-100 scale-100"
                leave-to="opacity-0 scale-95"
            >
                <div
                class="inline-block w-full max-w-screen-md p-6 my-8 text-left align-middle transition-all transform bg-white shadow-default"
                >
                <a href="#" @click="closeModalEditTeam" class="text-white absolute -top-7 right-0">
                    <img src="@/assets/images/icon-close.svg" alt="">
                </a>

                <DialogTitle
                    as="h3"
                    class="text-xl text-brand-red font-semibold tracking-tighter leading-6 text-center mb-8"
                >
                    Update Team <em>{{teamLib.store.forUpdate.team?.team_name}}</em>&nbsp;&nbsp;&nbsp;&nbsp;
                    <span title="Delete this team?" class="text-light-gray" @click="deleteTeam(teamLib.store.forUpdate.team)" style="cursor: pointer">
                        <i class="fas fa-trash"></i>
                    </span>
                </DialogTitle>

                <div class="challenge-categories flex flex-wrap items-center justify-center gap-4">
                    
                    <div class="flex flex-col lg:flex-row gap-8 mb-5">
                            <div class="w-full lg:w-1/2">
                                <div class="form-group">
                                    <label for="teamName">Team Name</label>
                                    <Field type="text" v-model="teamLib.store.forUpdate.team.team_name" name="teamName" class="form-control" />
                                    <small></small>
                                </div>
                            </div>

                            <div class="w-full lg:w-1/2">
                                <div class="form-group">
                                    <label for="teamInstagram">Instagram</label>
                                    <Field type="text" v-model="teamLib.store.forUpdate.team.instagram"  name="teamInstagram" class="form-control" />
                                </div>
                            </div>
                        </div>

                   
                </div>
                <div class="form-group mb-10" style="clear: both;">
                    <label style="clear: both; display: block;">Team Players</label>
                    <div class="gap-8">
                            <div class="p-2 border-2 m-1" style="float:left; width: 48%"
                                v-for="(p, idx) in teamLib.store.forUpdate.players" :key="idx"
                            >
                                {{p.full_name}}

                                <a href="#" title="remove player" @click="teamLib.removeUpPlayer(p.id)" class="" style="float:right;">
                                    x
                                </a>
                            </div>
                        </div>
                    
                </div>

                <div class="form-group pt-10">
                    <label style="clear: both; display: block;">Pick Players to add</label>
                    <button v-if="pickedPlayer"
                    style="float:right; margin-top: 10px"
                    type="button"
                    class="btn btn-primary"
                    @click="teamLib.addUpPlayer(pickedPlayer); pickedPlayer = ''"
                    >
                    Add
                    </button>
                    <Field as="select" v-model="pickedPlayer" name="players" class="form-control" style="width: 80%; float: left;">
                        <option value=""></option>
                        <option v-for="(player, idx) in teamLib.store.teamsData.available_players" 
                            :key="idx" :value="player.id">
                            {{player.full_name}}: {{player.email}}
                            </option>
                        
                    </Field>
                    
                </div>
                <div class="mt-4 text-center clear-both pt-10">
                    <button
                    type="button"
                    class="btn btn-primary"
                    @click="updateTeam()"
                    
                    >
                    Update Team
                    </button>
                </div>
                </div>
            </TransitionChild>
            </div>
        </div>
        </Dialog>
    </TransitionRoot>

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
import Btn from '@/components/Btn.vue'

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
        onMounted(async () => {
            console.log('~!~ mounted')
            playerLib.init();
            await teamLib.init();
        })
        const hunt = playerLib.huntStore.$state.currentHunt.hunt;
        const huntIsFinalized = (hunt.my_status == 'steps_completed') ? true : false;
        console.log('players', playerLib.store.players)
        const save = async () => {
            isLoading.value = true;
            const ok =  await playerLib.syncPlayers();
            
            isLoading.value = false;
            const hunt = playerLib.huntStore.$state.currentHunt.hunt;
            console.log('saving', ok, hunt)
            //const url = `/app/view/${hunt.race_id}/1?finalized=1`;
            if (ok) {
                //alert('Hunt details finalized.');
                //location.href = url;
            }

        }
        const baseurl = `/app/view/${hunt.race_id}/`;

        console.log('tplayers', teamLib.store.teamsData)
        let isOpenAddPlayer = ref(false);
        const closeModalAddPlayer = () => {
          isOpenAddPlayer.value = false
        };
        const openModalAddPlayer = () => {
          isOpenAddPlayer.value = true
        };

        let isOpenEditTeam = ref(false);
        const closeModalEditTeam = () => {
          isOpenEditTeam.value = false
        };
        const openModalEditTeam = (t) => {
          isOpenEditTeam.value = true
          teamLib.initUpdateTeam(t)
        };

        const pickedPlayer = ref('');
        const team = ref('');
        const instagram = ref('');

        const saveTeam = async (t, insta) => {
          const ok = await teamLib.saveTeam(t, insta);
          console.log({ok})
          if (ok) {
              pickedPlayer.value = '';
              team.value = '';
              instagram.value = '';
              await teamLib.init();
              closeModalAddPlayer()
          }
        }

    const updateTeam = async () => {
          const ok = await teamLib.updateTeam();
          console.log({ok})
          if (ok) {
              pickedPlayer.value = '';
              team.value = '';
              instagram.value = '';
              await teamLib.init();
              closeModalEditTeam()
          }
        }

        const deleteTeam = async (team) => {
            const c = confirm('Are you sure?');
            if (!c) return;

          const ok = await teamLib.deleteTeam(team.team_id);
          console.log({ok})
          if (ok) {
              pickedPlayer.value = '';
              team.value = '';
              instagram.value = '';
              await teamLib.init();
              closeModalEditTeam()
          }
        }    
        return {
            pickedPlayer, team, instagram,
            playerLib, showUpload, save, isLoading, huntIsFinalized,
            baseurl,
            isOpenAddPlayer, openModalAddPlayer, closeModalAddPlayer,
            teamLib, saveTeam,
            closeModalEditTeam, openModalEditTeam,
            isOpenEditTeam,
            updateTeam,
            deleteTeam
        }
    },
}
</script>