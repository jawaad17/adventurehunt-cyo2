<template>
    <div class="steps">
      <ul>
          <li style="cursor: pointer;" :class="setActive(1, step)">
              
              <h3 class="inline">
                  <a @click="clickLi(1)" v-if="testmode" :href="baseurl + '1'">Add Your Hunt (event) Info</a>
                  <a @click="clickLi(1)" v-else :href="baseurl + '1'">Update Your Hunt (event) Info</a>
                  &nbsp;
                  </h3>
<Popover class="relative inline" >
    <PopoverButton  @mouseout="open1 = false" @mouseover="open1 = true"><i class="fas fa-info-circle"></i></PopoverButton>
                  
              <transition
                  enter-active-class="transition duration-200 ease-out"
                  enter-from-class="translate-y-1 opacity-0"
                  enter-to-class="translate-y-0 opacity-100"
                  leave-active-class="transition duration-150 ease-in"
                  leave-from-class="translate-y-0 opacity-100"
                  leave-to-class="translate-y-1 opacity-0"
              >
                  <PopoverPanel v-if="open1" static class="tooltip" style="min-width: 200px">
                      <p>Name your Hunt, choose start date & time, set Hunt password</p>
                  </PopoverPanel>
              </transition>
              </Popover>
          </li>

          <li style="cursor: pointer;"   :class="setActive(2, step)">
              
              <h3 class="inline">
                  <a @click="clickLi('2/b')" v-if="testmode" :href="baseurl + '2/b'">Setup Your Stops, Clues & Challenges</a>
                  <a @click="clickLi('2/b')" v-else :href="baseurl + '2/b'">View Stops, Clues & Challenges</a>
              &nbsp;
              </h3>
            <Popover class="relative inline">
                <PopoverButton  @mouseout="open2 = false" @mouseover="open2 = true"><i class="fas fa-info-circle"></i></PopoverButton>
              <transition
                  enter-active-class="transition duration-200 ease-out"
                  enter-from-class="translate-y-1 opacity-0"
                  enter-to-class="translate-y-0 opacity-100"
                  leave-active-class="transition duration-150 ease-in"
                  leave-from-class="translate-y-0 opacity-100"
                  leave-to-class="translate-y-1 opacity-0"
              >
                  <PopoverPanel v-if="open2" static  class="tooltip" style="min-width: 200px">
                      <p>We offer thousands of existing stops and clues plus plenty of tips to guide you to create your own</p>
                  </PopoverPanel>
              </transition>
              </Popover>
          </li>

          <li style="cursor: pointer;"  :class="setActive(3, step)">
              
              <h3 class="inline">
                  <a @click="clickLi('2/b')" v-if="testmode" :href="baseurl + '2/b'">Add Your Challenges</a>
                  <a @click="clickLi('2/b')" v-else :href="baseurl + '2/b'">View Stop Challenges</a>
                  &nbsp;
                  </h3>
                <Popover class="relative inline">
                <PopoverButton @mouseout="open3 = false" @mouseover="open3 = true"><i class="fas fa-info-circle"></i></PopoverButton>
              <transition
                  enter-active-class="transition duration-200 ease-out"
                  enter-from-class="translate-y-1 opacity-0"
                  enter-to-class="translate-y-0 opacity-100"
                  leave-active-class="transition duration-150 ease-in"
                  leave-from-class="translate-y-0 opacity-100"
                  leave-to-class="translate-y-1 opacity-0"
              >
                  <PopoverPanel v-if="open3" static  class="tooltip"  style="min-width: 200px">
                      <p>We have over 100 to choose from, or you can add your own</p>
                  </PopoverPanel>
              </transition>
              </Popover>
          </li>

          <li  style="cursor: pointer;" :class="setActive(4, step)">
              
              <h3 class="inline">
                  <a @click="clickLi(4, 'testmode-only')"  v-if="testmode" :href="baseurl + '4'">Test Your Hunt</a>
                  <span v-else >Test Your Hunt</span>
                  &nbsp;
                  </h3>

              <Popover class="relative inline">
                  <PopoverButton @mouseout="open4 = false" @mouseover="open4 = true"><i class="fas fa-info-circle"></i></PopoverButton>
              <transition
                  enter-active-class="transition duration-200 ease-out"
                  enter-from-class="translate-y-1 opacity-0"
                  enter-to-class="translate-y-0 opacity-100"
                  leave-active-class="transition duration-150 ease-in"
                  leave-from-class="translate-y-0 opacity-100"
                  leave-to-class="translate-y-1 opacity-0"
              >
                  <PopoverPanel v-if="open4" static class="tooltip"  style="min-width: 200px">
                      <p>Before releasing your Hunt live to your group, you are required to test it.</p>
                  </PopoverPanel>
              </transition>
              </Popover>
          </li>

          <li style="cursor: pointer;" :class="setActive(5, step)">
              
              <h3 class="inline">
                  <span v-if="testmode" >Add Your Group Members</span>
                  <a @click="clickLi(5, 'final-only')"  v-else :href="baseurl + '5'">Add Your Group Members</a>
                  &nbsp;
            </h3>
<Popover class="relative  inline">
    <PopoverButton  @mouseout="open5 = false" @mouseover="open5 = true"><i class="fas fa-info-circle"></i></PopoverButton>
              <transition
                  enter-active-class="transition duration-200 ease-out"
                  enter-from-class="translate-y-1 opacity-0"
                  enter-to-class="translate-y-0 opacity-100"
                  leave-active-class="transition duration-150 ease-in"
                  leave-from-class="translate-y-0 opacity-100"
                  leave-to-class="translate-y-1 opacity-0"
              >
                  <PopoverPanel v-if="open5" static class="tooltip"  style="min-width: 200px">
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
    const open1 = ref(false);
    const open2 = ref(false);
    const open3 = ref(false);
    const open4 = ref(false);
    const open5 = ref(false);
    return {
        open1, open2, open3, open4, open5,
      step, setActive, testmode, id, baseurl, clickLi
    }
  }
}
</script>