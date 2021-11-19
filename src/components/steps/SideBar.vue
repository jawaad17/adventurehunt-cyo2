<template>
    <div class="steps">
      <ul>
          <li style="cursor: pointer;" @click="clickLi(1)" :class="setActive(1, step)">
              <Popover class="relative">
              <h3>
                  <a v-if="testmode" :href="baseurl + '1'">Add Your Hunt (event) Info</a>
                  <a v-else :href="baseurl + '1'">Update Your Hunt (event) Info</a>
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

          <li style="cursor: pointer;"  @click="clickLi('2/b')" :class="setActive(2, step)">
              <Popover class="relative">
              <h3>
                  <a v-if="testmode" :href="baseurl + '2/b'">Setup Your Stops, Clues & Challenges</a>
                  <a v-else :href="baseurl + '2/b'">View Stops, Clues & Challenges</a>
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

          <li style="cursor: pointer;" @click="clickLi('2/b')" :class="setActive(3, step)">
              <Popover class="relative">
              <h3>
                  <a v-if="testmode" :href="baseurl + '2/b'">Add Your Challenges</a>
                  <a v-else :href="baseurl + '2/b'">View Stop Challenges</a>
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

          <li  style="cursor: pointer;" @click="clickLi(4, 'testmode-only')"  :class="setActive(4, step)">
              <Popover class="relative">
              <h3>
                  <a v-if="testmode" :href="baseurl + '4'">Test Your Hunt</a>
                  <span v-else >Test Your Hunt</span>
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
                      <p>Before releasing your Hunt live to your group, you are required to test it.</p>
                  </PopoverPanel>
              </transition>
              </Popover>
          </li>

          <li style="cursor: pointer;" @click="clickLi(5, 'final-only')" :class="setActive(5, step)">
              <Popover class="relative">
              <h3>
                  <span v-if="testmode" >Add Your Group Members</span>
                  <a v-else :href="baseurl + '5'">Add Your Group Members</a>
                  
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
                      <p>Names & emails</p>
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
    const step = useRouteParams('step');
    const huntStore = useHunt();
    const id = huntStore.getCurrentId();
    var baseurl = `/app/view/${id}/`;
    var testmode;

    const huntStatus = huntStore.$state.currentHunt?.hunt.my_status;
    if (huntStatus !== 'steps_completed') {
        testmode = true;
    } else {
        //baseurl = `/?_=`;
        testmode = false;
    }

    const clickLi = (s, str) => {
        if (str && str == 'final-only' && testmode == true) return;
         if (str && str == 'testmode-only' && testmode == false) return;
        
        location.href = baseurl + s;
    }

    const setActive = (s, step, str) => {
       
      if (step >= s) return 'active';
      return '';
    }

    return {
      step, setActive, testmode, id, baseurl, clickLi
    }
  }
}
</script>