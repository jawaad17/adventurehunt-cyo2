<template>
<client-only>
	<header class="bg-white border-b-4 border-light-gray">
        <div class="w-11/12 mx-auto py-2">
        <a href="/"><img alt="Vue logo" src="@/assets/logo.png" width="80" /></a>
        </div>
    </header>
    <div v-show="substep == 'a'">
        <Step2Welcome :id="id" />
    </div>
    <div v-show="substep == 'b' " class="w-full wrapper" id="mainContainer" ref="mainContainer" style="border: 0px solid red;">
        <div v-if="huntStatus == 'steps_completed' " class="lg:w-1/3 2xl:w-1/4 sidebar flex flex-col viewmode">
        <h2 class="font-bold text-2xl"> <i class="far fa-map" style="opacity: 0.4"></i>&nbsp;&nbsp; {{huntData.title}}</h2>
            <div class="divide-gray-400"
            v-for="stop in huntData.wizard.stops" :key="stop.id">

                

                <div class="flex py-5">
                        <div class="loc-number">{{stop.index + 1}}</div>
                        <div>
                            <h2 class="font-semibold">{{stop.title}}</h2>
                            <p class="text-sm">{{stop.address}}</p>
                            
                            <p>
                                <span v-for="ch in stop.challenges" :key="ch.challenge"
                                    class="inline-flex items-center justify-center px-2 py-1 ml-3 text-xs font-normal leading-none text-white bg-red rounded"
                                >
                                    {{ch.challenge}} | {{ch.points}}
                                </span>

                                <span v-if="stop.nochallenge == true"
                            class="inline-flex items-center justify-center px-2 py-1 ml-3 text-xs font-normal leading-none text-white bg-red bg-opacity-70	 rounded"
                            >no challenges</span>
                            </p>
                            
                        </div>
                        
                    
                 </div>       

            </div>
        </div>
        <div v-else class="lg:w-1/3 2xl:w-1/4 sidebar flex flex-col editmode">
          <Field type="text" name="" id="search-box" class="form-control" placeholder="Search for Location" />
         <p class="text-right">
             <a class="p-1 text-sm text-brand-red" 
                title="Click to show/hide help." href="javascript:;" 
                @click="howto = !howto" v-if="cyoMapLib.store.getRoutesTotal() > 0">How to add stops. <i class="fas fa-info-circle"></i></a>
        </p>
          <p v-show="howto"  class="p-4 m-0 mt-3 border rounded font-extralight" >
              <a href="#" @click="howto = false" class="relative float-right -mt-3 text-gray-400" title="close help info.">
                    x
                </a>
              <ul style="list-style: disc;" class="m-2 pl-4">
                        <li class="pb-3">click on the <img alt="Vue logo" src="@/assets/images/star-marker.png" width="25" class="inline" /> icon, then click on "Add Stop" to use our suggested stop.</li>
                        <li class="pb-3">use our "Search Location" tool, then click on the desired location on the map to add your first stop.</li>
                        <li class="pb-3">drag the map to the desired part, then click on the map to add.</li>
                    </ul>
          </p>
            <p v-if="cyoMapLib.store.getRoutesTotal() < 1"  class="p-4 m-0 mt-3 border rounded">
                <strong>To add your first Stop, You can...</strong>
                    <ul style="list-style: disc;" class="m-2 pl-4">
                        <li class="pb-3">click on the <img alt="Vue logo" src="@/assets/images/star-marker.png" width="25" class="inline" /> icon, then click on "Add Stop" to use our suggested stop.</li>
                        <li class="pb-3">use our "Search Location" tool, then click on the desired location on the map to add your first stop.</li>
                        <li class="pb-3">drag the map to the desired part, then click on the map to add.</li>
                    </ul>
            </p>
            <div v-if="cyoMapLib.store.getRoutesTotal() > 0">
            <form class="pt-4" style="border: 0px solid yellow;" v-if="cyoMapLib.store.$state.focusedRoute">
                        <select @change="cyoMapLib.selectStop($event.target.value, $event); " class="float-right h-10 absolute -mt-1 right-5">
                           <option value="">Select Stop</option>

                           <option 
                            v-for="index in cyoMapLib.store.getRoutesTotal()" 
                            :value="index" 
                            :key="index">Stop {{index}}</option>
                           
                        </select>
                <div class="form-group mb-5">
                    
                    <Popover class="relative info">
                        
                        <h3>Select Stop {{cyoMapLib.store.$state.focusedRoute.ctr}} <PopoverButton><i class="fas fa-info-circle"></i></PopoverButton>
                            
                            </h3>


                        <transition
                            enter-active-class="transition duration-200 ease-out"
                            enter-from-class="translate-y-1 opacity-0"
                            enter-to-class="translate-y-0 opacity-100"
                            leave-active-class="transition duration-150 ease-in"
                            leave-from-class="translate-y-0 opacity-100"
                            leave-to-class="translate-y-1 opacity-0"
                        >
                            <PopoverPanel class="tooltip">
                                <p>We suggest things unique to your group, company, area, etc. For example:</p>
                                <ul>
                                    <li>Historical landmarks & statues</li>
                                    <li>Great view points & public parks</li>
                                    <li>Outdoorsy, adventurous locations</li>
                                    <li>Indoor stops are discouraged as service is weak and GPS doesn’t read elevation from 1st to 20th floor</li>
                                </ul>
                            </PopoverPanel>
                        </transition>

                                            



                    </Popover>


                    

                    <div class="flex py-5">
                        <div class="loc-number">{{cyoMapLib.store.$state.focusedRoute.ctr}}</div>
                        <div>
                            <p class="text-sm">{{cyoMapLib.store.$state.focusedRoute.address}}</p>
                            <p class="text-sm">{{cyoMapLib.store.$state.focusedRoute.away}}</p>
                               <p class="text-sm"><a href="javascript:;" @click="cyoMapLib.removeStopMarker(cyoMapLib.store.$state.focusedRoute.ctr - 1)"
                                class=""><i class="fas fa-trash"></i> remove</a>
                            </p>

                        </div>
                    </div>
                </div>

                <div class="form-group mb-5">
                    <Popover class="relative info">
                        <h3>Add Clue to Stop {{cyoMapLib.store.$state.focusedRoute.ctr}}<PopoverButton><i class="fas fa-info-circle"></i></PopoverButton>
                        
                        </h3>

                        <transition
                            enter-active-class="transition duration-200 ease-out"
                            enter-from-class="translate-y-1 opacity-0"
                            enter-to-class="translate-y-0 opacity-100"
                            leave-active-class="transition duration-150 ease-in"
                            leave-from-class="translate-y-0 opacity-100"
                            leave-to-class="translate-y-1 opacity-0"
                        >
                            <PopoverPanel class="tooltip">
                                <p>Clues can be simple or complex </p>
                                <ul>
                                    <li>“Our company’s favorite bar to relax after work.”</li>
                                    <li>“YO Adrian! This statue marks the heart of Philly.” </li>
                                    <li>“Dad’s second home growing up as a kid.”</li>
                                    <li>“A famous beach in Orange County, a beautiful waterfall here in SF!”</li>
                                </ul>
                            </PopoverPanel>
                        </transition>
                    </Popover>
                    
                    <textarea 
                      @change="cyoMapLib.store.setRouteData(cyoMapLib.store.$state.focusedRoute.id, 'clue', $event.target.value)"
                      @keypress="maxTextForClue($event, $event.target.value)"
                      v-model="cyoMapLib.store.$state.focusedRoute.clue"
                      >
                      
                    </textarea>
                    <p style="font-size: 0.8em;">remaining characters: <b>{{(200 - ((cyoMapLib.store.$state.focusedRoute?.clue) ? cyoMapLib.store.$state.focusedRoute?.clue?.length*1 : 0))}}</b></p>

                    
                </div>

                <div class="form-group mb-5 " :class="{'hidden': cyoMapLib.store.$state.focusedRoute?.nochallenge}">
                    <Popover class="relative info">
                        <h3>Add Challenges to Stop  {{cyoMapLib.store.$state.focusedRoute.ctr}}<PopoverButton><i class="fas fa-info-circle"></i></PopoverButton></h3>
                        <p><small>Participants must obtain 5 points before proceeding on to the next stop / clue</small></p>
                        <transition
                            enter-active-class="transition duration-200 ease-out"
                            enter-from-class="translate-y-1 opacity-0"
                            enter-to-class="translate-y-0 opacity-100"
                            leave-active-class="transition duration-150 ease-in"
                            leave-from-class="translate-y-0 opacity-100"
                            leave-to-class="translate-y-1 opacity-0"
                        >
                            <PopoverPanel class="tooltip">
                                <p>Click on + Add Challenge to Start</p>
                                <ul>
                                    <li>Pick on our preset challenges or</li>
                                    <li>Add Your Own!</li>
                                    <li>You may set lower points for easier challenge or</li>
                                    <li>Set higher value to those challenges you most want to be completed</li>
                                    <li style="display:none;">Total of 3 Challenges Points per stop will be needed to move on.</li>
                                    <li>Not every stop has to include challenges, we recommend about ⅔ of your stops to have challenges.</li>
                                </ul>
                            </PopoverPanel>
                        </transition>
                    </Popover>
                    <div class="mt-5">
                      <div v-for="(chl, cidx) in cyoMapLib.store.$state.focusedRoute.challenges" :key="chl.id" class="flex">
                        <p class="text-brand-red font-bold mr-5 flex-shrink-0 text-lg">1</p>
                          <div><p class="text-lg font-medium">{{chl.challenge}}</p>
                          <p>
                          <span class="text-medium-gray text-sm">{{chl.points}} points</span>&nbsp;&nbsp;&nbsp;
                          <a href="javascript:;" title="remove this challenge" @click="removeChallenge(cyoMapLib.store.$state.focusedRoute.id, cidx)"
                                class="text-medium-gray text-sm" style=""><i class="fas fa-trash"></i> remove</a>
                          </p></div>
                        </div>
                    
                    </div>
                    <div class="mt-5"><button type="button" @click="openModal" class="btn-link">+ Add Challenge</button></div>
                </div>
                <div class="py-3 mt-auto text-center">
                    <button type="button" 
                    
                        @click="cyoMapLib.store.setRouteData(cyoMapLib.store.$state.focusedRoute.id, 'nochallenge', !cyoMapLib.store.$state.focusedRoute?.nochallenge)"
                         class="btn-transparent text-sm">
                         <span v-if="cyoMapLib.store.$state.focusedRoute?.nochallenge">
                             Enable
                         </span>
                         <span v-else>
                             Disable
                         </span>
                         challenges for this stop
                         </button>
                </div>

                <div class="py-3 mt-auto text-center">
                    <hr class="py-3" />
                    <a :href="`/app/view/${id}/1`" class="btn-link btn">&laquo; Back</a>&nbsp;&nbsp;
                    <button type="button" @click="goStep3"
                        :xdisabled="!cyoMapLib.store.$state.setupStopsOk"
                     :class="{
                         'disabled': !cyoMapLib.store.$state.setupStopsOk, 
                         'btn-primary': cyoMapLib.store.$state.setupStopsOk
                         }"
                     class="btn text-sm">Setup Hunt Route <i class="fas fa-arrow-right ml-5"></i></button>
                </div>
            </form>
            </div>
            
        </div>
        <div class="lg:w-2/3 2xl:w-3/4 flex flex-col" style="float:right; border: 0px solid green;">
            <p>
              <a @click="mapLogic.setMapBounds()" class="btn btn-primary hidden">show all markers</a>
            </p>
            
            <g-map
            :disableUI="false"
            :zoom="12"
            mapType="roadmap"
            :center="{ lat: 38.8977859, lng: -77.0057621 }">
            </g-map>

        </div>
    </div>

    <TransitionRoot appear :show="isOpen" as="template">
        <Dialog as="div" @close="closeModal">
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
                <a href="#" @click="closeModal" class="text-white absolute -top-7 right-0">
                    <img src="@/assets/images/icon-close.svg" alt="">
                </a>

                <DialogTitle
                    as="h3"
                    class="text-xl text-brand-red font-semibold tracking-tighter leading-6 text-center mb-8"
                >
                    Add Challenge
                </DialogTitle>

                <div class="challenge-categories flex flex-wrap items-center justify-center gap-4 mb-10">
                    
                    <a href="javascript:;" @click="pickedChallenge = name"
                        v-for="( value, name ) in hunt.$state.challenges" :key="name"
                        class="flex items-center border border-light-gray px-5 py-3 rounded">
                        <div class="mr-5">
                            <img :src="getSrc(value.icon)" alt="" class="hidden">
                            <img :src="`/images/${value.icon}`" alt="">
                            </div>
                        <p class=" text-lg font-semibold tracking-tighter"
                            :class="{'text-brand-red': (pickedChallenge == name), 'text-dark-gray': (pickedChallenge != name)}"
                            >{{value.name}}</p>
                    </a>
                    <a href="javascript:;" @click="pickedChallenge = 'custom'"
                        
                        class="flex items-center border border-light-gray px-5 py-3 rounded">
                        <div class="mr-5">
                            <img :src="`/images/custom.svg`" alt="">
                            </div>
                        <p class=" text-lg font-semibold tracking-tighter"
                            :class="{'text-brand-red': (pickedChallenge == 'custom'), 'text-dark-gray': (pickedChallenge != 'custom')}"
                            >Add My Own</p>
                    </a>

                   
                </div>

                <div class="form-group mb-5">
                    <label for="">Challenge</label>
                    <select @change="setChallenge($event)" class="form-control" :class="{'hidden': (pickedChallenge == 'custom')}">
                        <option value=""></option>
                        <option v-for="item in hunt.getChallenges(pickedChallenge)" :key="item.id" :value="item.id">
                            {{item.name}}
                        </option>
                    </select>
                    <input @keyup="setChallengeCustom($event)"
                        type="text" class="form-control" :class="{'hidden': (pickedChallenge != 'custom')}" />
                </div>

                <div class="form-group mb-5">
                    <label for="">Points for This Challenge</label>
                    <select @change="setChallengePoint($event)" class="form-control">
                      <option value=""></option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                    </select>
                </div>
                <p class="-mt-4 text-gray-400"><em>Participants must obtain 3 points before proceeding on to the next clue / stop</em></p>

                <div class="mt-6 text-center">
                    <button
                    type="button"
                    class="btn btn-primary"
                    @click="addChallenge(cyoMapLib.store.$state.focusedRoute.id)"
                    >
                    Add Challenge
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

<script>
//import { useMap, pubsub, mapLogic } from '@/hooks/app/wizard/step2';
import GMap from '@/components/GMap.vue';
import { cyoMapLib } from '@/hooks/app/map';
import { useCyoMapStore } from '@/stores/cyomap';
import { useHunt } from '@/stores/hunt';
import { useRouter } from 'vue-router';
import { useRouteParams } from '@/hooks/route-params';
import Step2Welcome from '@/components/steps/Step2Welcome.vue';

import { ref, onMounted } from 'vue'
import {
        Popover,
        PopoverButton,
        PopoverPanel,
        TransitionRoot,
        TransitionChild,
        Dialog,
        DialogOverlay,
        DialogTitle, 
} from '@headlessui/vue'
import { Field, useForm } from 'vee-validate'
import { waitFor } from '@/hooks/helpers';

//needs testing on build
const getSrc = (name) => {
    const path = `/src/assets/images/${name}`;
//    console.log('getsrc', path)
    const modules = import.meta.globEager("/src/assets/images/*.svg");
    return modules[path].default;
  };

export default {
    name: "Step-2",
    components: {
        Step2Welcome,
        GMap,
        Popover, 
        PopoverButton,
        PopoverPanel, 
        Field,
        TransitionRoot,
        TransitionChild,
        Dialog,
        DialogOverlay,
        DialogTitle,
    },

    setup() {
        const router = useRouter();
        const hunt = useHunt();
        const cyoMapStore = useCyoMapStore();
        const mainContainer = ref(null);
        let clue = ref('');
        let isOpen = ref(false);
        const challenges = hunt.$state.challenges;
        let pickedChallenge = ref();
        let chl = ref({id: null, challenge: null, points: null});
        
        //const substep = ref('A');
        const substep = useRouteParams('sub', async (nsub) => {
            substep.value = nsub;
            if (nsub == 'b') {
                await waitFor(100)
                cyoMapLib.setMapBounds();
            }
        });

        onMounted(() => {
            const cyoMapStore = useCyoMapStore();
            cyoMapLib.store.reviewRoutes();
            //const el = document.querySelector('#mainContainer')
            //cyoMapLib.store.$state._height = el.clientHeight
            setTimeout(()=> {
                console.log('mainContainer', mainContainer._value.clientHeight)
                cyoMapLib.store.$state._height = mainContainer._value.clientHeight

                cyoMapLib.store.reviewRoutes();
            }, 2000)
        })
        const closeModal = () => {
          isOpen.value = false
        };
        const openModal = () => {
            console.log('cha', hunt.$state)
          isOpen.value = true
        };
        
        function setChallenge (e) {
          const v = e.target.value;
          const txt = e.target.options[e.target.options.selectedIndex].text;
          chl.value.challenge = txt;
          chl.value.id = v;
          
          console.log(v, txt)
        }

        function setChallengeCustom (e) {
          const v = e.target.value;
          chl.value.challenge = v;
          chl.value.id = 0;
          
          console.log(v, txt)
        }
        
        function setChallengePoint (e) {
          const v = e.target.value;
          chl.value.points = v;
        }

        function addChallenge(id) {
          if (!chl.value.challenge || !chl.value.points) {
            alert('Please set challenge and points.')
            return;
          }
          cyoMapLib.store.setRouteData(id, 'challenges', chl.value, true);

          chl.value = {id: null, challenge: null, points: null};
          closeModal();
        }

        function removeChallenge(sId, cIdx) {
            console.log({sId, cIdx})
            cyoMapLib.store.removeRouteChallenge(sId, cIdx);
        }
        function goStep3() {
            if (!cyoMapLib.store.$state.setupStopsOk) {
                var issues = "\n\n" + cyoMapLib.store.$state.setupStopIssue.join("\n");
                alert('You need to complete the following to continue.' + issues);
                return;
            }
            const id = hunt.getCurrentId();
            const url = `/app/view/${id}/3`;
            router.push(url);
        }
        function goToMapView() {
            const id = hunt.getCurrentId();
            const url = `/app/view/${id}/2/b`;
            router.push(url);
        }
        function maxTextForClue(ev, str) {
            //console.log({masx: str, tt: str.length})
            if(str.length >= 200) {
                ev.preventDefault();
                if (str.length > 200) {
                    ev.target.value = ev.target.value.substring(0, 200)
                }
            }
        }

        const id = hunt.getCurrentId();
        const huntData = hunt.$state?.currentHunt?.hunt || {};
        const huntStatus = huntData.my_status || null;
        const howto = ref(false);
        //alert('e')
        console.log('vyomapstore', cyoMapStore, huntStatus, huntData)
        return {
            howto,
            goStep3, mainContainer, substep, goToMapView, id, huntStatus, huntData,
            cyoMapLib, cyoMapStore, hunt, challenges, getSrc, pickedChallenge,
            isOpen,
            closeModal,
            openModal,
            setChallenge, setChallengeCustom, setChallengePoint, addChallenge, removeChallenge,
            maxTextForClue
        }
    },
}
</script>
<style scoped>
button.disabled {
    color: #ccc;
}
</style>