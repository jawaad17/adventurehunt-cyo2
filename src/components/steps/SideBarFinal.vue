<template>
  <div class="steps">
                    <ul>
                        <div class="step-line" style="height: 80%;"></div>
                        <li class="active">
                            
                            <h3 class="inline">
                                <a :href="baseurl + '1'">Update Your Hunt (event) Info</a>&nbsp;
                            </h3>
<Popover class="relative inline"><PopoverButton @mouseout="close(k, 1)" @mouseover="open(k, 1)"><i class="fas fa-info-circle"></i></PopoverButton>
                            <transition
                                enter-active-class="transition duration-200 ease-out"
                                enter-from-class="translate-y-1 opacity-0"
                                enter-to-class="translate-y-0 opacity-100"
                                leave-active-class="transition duration-150 ease-in"
                                leave-from-class="translate-y-0 opacity-100"
                                leave-to-class="translate-y-1 opacity-0"
                            >
                                <PopoverPanel v-if="k[1]" static  class="tooltip"  style="min-width: 200px">
                                    <p>Name your Hunt, choose start date & time, set Hunt password</p>
                                </PopoverPanel>
                            </transition>
                            </Popover>
                        </li>

                        <li class="active">
                            
                            <h3 class="inline">
                                <a :href="baseurl + '2/b'">View Hunt Stops & Clues</a>&nbsp;
                                </h3>
<Popover class="relative inline"><PopoverButton @mouseout="close(k, 2)" @mouseover="open(k, 2)"><i class="fas fa-info-circle"></i></PopoverButton>
                            <transition
                                enter-active-class="transition duration-200 ease-out"
                                enter-from-class="translate-y-1 opacity-0"
                                enter-to-class="translate-y-0 opacity-100"
                                leave-active-class="transition duration-150 ease-in"
                                leave-from-class="translate-y-0 opacity-100"
                                leave-to-class="translate-y-1 opacity-0"
                            >
                                <PopoverPanel v-if="k[2]" static  class="tooltip"  style="min-width: 200px">
                                    <p>We offer thousands of existing stops and clues plus plenty of tips to guide you to create your own</p>
                                </PopoverPanel>
                            </transition>
                            </Popover>
                        </li>

                        <li class="active">
                            
                            <h3 class="inline">
                                <a :href="baseurl + '2/b'">View Stop Challenges</a>
                                &nbsp;</h3>
<Popover class="relative inline"><PopoverButton @mouseout="close(k, 3)" @mouseover="open(k, 3)"><i class="fas fa-info-circle"></i></PopoverButton>
                            <transition
                                enter-active-class="transition duration-200 ease-out"
                                enter-from-class="translate-y-1 opacity-0"
                                enter-to-class="translate-y-0 opacity-100"
                                leave-active-class="transition duration-150 ease-in"
                                leave-from-class="translate-y-0 opacity-100"
                                leave-to-class="translate-y-1 opacity-0"
                            >
                                <PopoverPanel v-if="k[3]" static  class="tooltip"  style="min-width: 200px">
                                    <p>We have over 100 to choose from, or you can add your own</p>
                                </PopoverPanel>
                            </transition>
                            </Popover>
                        </li>

                        <li class="active">
                            
                            <h3 class="inline">Test Your Hunt&nbsp;</h3>
<Popover class="relative inline"><PopoverButton @mouseout="close(k, 4)" @mouseover="open(k, 4)"><i class="fas fa-info-circle"></i></PopoverButton>
                            <transition
                                enter-active-class="transition duration-200 ease-out"
                                enter-from-class="translate-y-1 opacity-0"
                                enter-to-class="translate-y-0 opacity-100"
                                leave-active-class="transition duration-150 ease-in"
                                leave-from-class="translate-y-0 opacity-100"
                                leave-to-class="translate-y-1 opacity-0"
                            >
                                <PopoverPanel v-if="k[4]" static  class="tooltip"  style="min-width: 200px">
                                    <p>Before releasing your Hunt live to your group, you are required to test it.</p>
                                </PopoverPanel>
                            </transition>
                            </Popover>
                        </li>

                        <li class="active">
                            
                            <h3 class="inline">Setup Members & Teams&nbsp;</h3>
<Popover class="relative inline"><PopoverButton @mouseout="close(k, 5)" @mouseover="open(k, 5)"><i class="fas fa-info-circle"></i></PopoverButton>
                            <transition
                                enter-active-class="transition duration-200 ease-out"
                                enter-from-class="translate-y-1 opacity-0"
                                enter-to-class="translate-y-0 opacity-100"
                                leave-active-class="transition duration-150 ease-in"
                                leave-from-class="translate-y-0 opacity-100"
                                leave-to-class="translate-y-1 opacity-0"
                            >
                                <PopoverPanel v-if="k[5]" static  class="tooltip"  style="min-width: 200px">
                                    <p>Add members and create Teams</p>
                                </PopoverPanel>
                            </transition>
                            </Popover>
                        </li>
                    </ul>
                </div>
</template>

<script>
import { Popover, PopoverButton, PopoverPanel, RadioGroup, RadioGroupLabel, RadioGroupOption, } from '@headlessui/vue'
import { useRouteParams } from '@/hooks/route-params';
import { useHunt } from '@/stores/hunt';
import { ref } from 'vue';
export default {
  components: { 
    Popover, 
    PopoverButton,
    PopoverPanel, 
    RadioGroup,
    RadioGroupLabel,
    RadioGroupOption
  },
  setup() {
    const huntStore = useHunt();
    const id = huntStore.getCurrentId();
    var baseurl = `/app/view/${id}/`;

    const k = ref([false,false,false,false,false,false]);

        function open(k,i) {
           
           k[i] = true
        }

        function close (k,i) {
             k[i] = false
        }

        return { 
            k, open, close, baseurl, id
        }
  }
}
</script>