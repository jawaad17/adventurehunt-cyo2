<template>
<client-only>
	<header class="bg-white border-b-4 border-light-gray">
        <div class="w-11/12 mx-auto py-2">
            <img alt="Vue logo" src="@/assets/logo.png" width="80" />
        </div>
    </header>

    <div class="w-full wrapper">
        <div class="lg:w-1/3 2xl:w-1/4 sidebar flex flex-col">
            <form v-for="stop in stops" :key="`_${stop.ctr}`" style="border: 1px solid yellow;">
                <div class="form-group mb-5">
                    <Popover class="relative info">
                        <h3>Select Stop {{stop.ctr}} <PopoverButton><i class="fas fa-info-circle"></i></PopoverButton></h3>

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
                    <a href="javascript:;" @click.prevent="removeStop(stop.ctr)">del</a>
                    <Field type="text" name="" class="form-control" placeholder="Search for Location" />

                    <div class="flex py-5">
                        <div class="loc-number">{{stop.ctr}}</div>
                        <div>
                            <p class="text-sm">{{stop.address}}</p>
                        </div>
                    </div>
                </div>

                <div class="form-group mb-5">
                    <Popover class="relative info">
                        <h3>Add Clue to Stop {{stop.ctr}} <PopoverButton><i class="fas fa-info-circle"></i></PopoverButton></h3>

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
                    
                    <textarea></textarea>

                    
                </div>

                <div class="form-group mb-5">
                    <Popover class="relative info">
                        <h3>Add Challenges to Stop {{stop.ctr}} <PopoverButton><i class="fas fa-info-circle"></i></PopoverButton></h3>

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
                    
                    <div class="mt-5"><button type="button" @click="openModal" class="btn-link">+ Add Challenge</button></div>
                </div>
            </form>

            <div class="py-3 mt-auto text-center">
                <button type="button" class="btn-transparent text-sm">Challenges not required for this stop</button>
            </div>
        </div>
        <div class="lg:w-2/3 2xl:w-3/4 flex flex-col" style="float:right; border: 1px solid green;">
            <p>
              <a @click="mapLogic.setMapBounds()" class="btn btn-primary">show all markers</a>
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
                    <a href="#" class="flex items-center border border-light-gray px-5 py-3 rounded">
                        <div class="mr-5"><img src="@/assets/images/funtailgategames.svg" alt=""></div>
                        <p class="text-dark-gray text-lg font-semibold tracking-tighter">Fun Tailgate Games</p>
                    </a>

                    <a href="#" class="flex items-center border border-light-gray px-5 py-3 rounded">
                        <div class="mr-5"><img src="@/assets/images/sports.svg" alt=""></div>
                        <p class="text-dark-gray text-lg font-semibold tracking-tighter">Sports</p>
                    </a>

                    <a href="#" class="flex items-center border border-light-gray px-5 py-3 rounded">
                        <div class="mr-5"><img src="@/assets/images/teamunity.svg" alt=""></div>
                        <p class="text-dark-gray text-lg font-semibold tracking-tighter">Team Unity</p>
                    </a>

                    <a href="#" class="flex items-center border border-light-gray px-5 py-3 rounded">
                        <div class="mr-5"><img src="@/assets/images/promotional.svg" alt=""></div>
                        <p class="text-dark-gray text-lg font-semibold tracking-tighter">Promotional</p>
                    </a>

                    <a href="#" class="flex items-center border border-light-gray px-5 py-3 rounded">
                        <div class="mr-5"><img src="@/assets/images/nostalgicchildhood.svg" alt=""></div>
                        <p class="text-dark-gray text-lg font-semibold tracking-tighter">Nostalgic Childhood</p>
                    </a>

                    <a href="#" class="flex items-center border border-light-gray px-5 py-3 rounded">
                        <div class="mr-5"><img src="@/assets/images/brain.svg" alt=""></div>
                        <p class="text-dark-gray text-lg font-semibold tracking-tighter">Brain</p>
                    </a>

                    <a href="#" class="flex items-center border border-light-gray px-5 py-3 rounded">
                        <div class="mr-5"><img src="@/assets/images/socialtrends.svg" alt=""></div>
                        <p class="text-dark-gray text-lg font-semibold tracking-tighter">Social Trends</p>
                    </a>

                    <a href="#" class="flex items-center border border-light-gray px-5 py-3 rounded">
                        <div class="mr-5"><img src="@/assets/images/funny.svg" alt=""></div>
                        <p class="text-dark-gray text-lg font-semibold tracking-tighter">Funny</p>
                    </a>

                    <a href="#" class="flex items-center border border-light-gray px-5 py-3 rounded">
                        <div class="mr-5"><img src="@/assets/images/dogood.svg" alt=""></div>
                        <p class="text-dark-gray text-lg font-semibold tracking-tighter">Do Good / Feel Good</p>
                    </a>

                    <a href="#" class="flex items-center border border-light-gray px-5 py-3 rounded">
                        <div class="mr-5"><img src="@/assets/images/swimsuit.svg" alt=""></div>
                        <p class="text-dark-gray text-lg font-semibold tracking-tighter">Swimsuit</p>
                    </a>

                    <a href="#" class="flex items-center border border-light-gray px-5 py-3 rounded">
                        <div class="mr-5"><img src="@/assets/images/water.svg" alt=""></div>
                        <p class="text-dark-gray text-lg font-semibold tracking-tighter">Water, No Swimsuit</p>
                    </a>

                    <a href="#" class="flex items-center border border-light-gray px-5 py-3 rounded">
                        <div class="mr-5"><img src="@/assets/images/snow.svg" alt=""></div>
                        <p class="text-dark-gray text-lg font-semibold tracking-tighter">Snow</p>
                    </a>
                </div>

                <div class="form-group mb-5">
                    <label for="">Challenge</label>
                    <select class="form-control">
                        <option value="">Tandem bike ride (equipment not provided)</option>
                    </select>
                </div>

                <div class="form-group mb-5">
                    <label for="">Points for This Challenge</label>
                    <select class="form-control">
                        <option value="">1</option>
                        <option value="">2</option>
                        <option value="">3</option>
                    </select>
                </div>
                

                <div class="mt-4 text-center">
                    <button
                    type="button"
                    class="btn btn-primary"
                    @click="closeModal"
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
import { useMap, pubsub, mapLogic } from '@/hooks/app/wizard/step2';
import GMap from '@/components/GMap.vue'

import { ref } from 'vue'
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

export default {
    name: "Step-2",
    components: {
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
        let isOpen = ref(false);
        const apiKey = 'AIzaSyCR-Z1mE5SV3XR8EVsJv6y2VCoxV1mIKgk';
        
        const center = { lat: 40.689247, lng: -74.044502 }
        const mapStore = useMap();
        function removeStop(ctr) {
            console.log('>> removeStop')
          pubsub.emit('removedStop', ctr);
          mapLogic.deleteStop(ctr);
        }
        return {
            stops: mapStore.$state.stops, mapStore, removeStop, mapLogic,
            isOpen,
            closeModal() {
                isOpen.value = false
            },
            openModal() {
                isOpen.value = true
            },
            
        }
    },
}
</script>