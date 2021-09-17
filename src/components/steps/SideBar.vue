<template>
    <div class="steps">
      <ul>
          <li :class="setActive(1, step)">
              <Popover class="relative">
              <h3>Add Your Hunt (event) Info<PopoverButton><i class="fas fa-info-circle"></i></PopoverButton></h3>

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

          <li  :class="setActive(2, step)">
              <Popover class="relative">
              <h3>Setup Your Stops, Clues & Challenges<PopoverButton><i class="fas fa-info-circle"></i></PopoverButton></h3>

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

          <li :class="setActive(3, step)">
              <Popover class="relative">
              <h3>Add Your Challenges<PopoverButton><i class="fas fa-info-circle"></i></PopoverButton></h3>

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

          <li  :class="setActive(4, step)">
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

          <li  :class="setActive(5, step)">
              <Popover class="relative">
              <h3>Add Your Group Members<PopoverButton><i class="fas fa-info-circle"></i></PopoverButton></h3>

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
    const setActive = (s, step) => {
      if (step >= s) return 'active';
      return '';
    }
    return {
      step, setActive
    }
  }
}
</script>