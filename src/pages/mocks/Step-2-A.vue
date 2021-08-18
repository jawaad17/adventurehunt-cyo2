<template>
<client-only>
	<header class="bg-white border-b-4 border-light-gray">
        <div class="w-11/12 mx-auto py-2">
            <img alt="Vue logo" src="@/assets/logo.png" width="80" />
        </div>
    </header>

    <div class="w-full wrapper">
        <div class="lg:w-1/4 sidebar">
            <form>
                <div class="form-group">
                    <Popover class="relative info">
                        <h3>Select Stop 1 <PopoverButton><i class="fas fa-info-circle"></i></PopoverButton></h3>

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
                    
                    <Field type="text" name="" class="form-control" placeholder="Search for Location" />

                </div>
            </form>
        </div>
    </div>
</client-only>
</template>

<script>
import { ref } from 'vue'
import { Popover, PopoverButton, PopoverPanel, RadioGroup, RadioGroupLabel, RadioGroupOption, } from '@headlessui/vue'
import { Field, useForm } from 'vee-validate'

export default {
    name: "Step-2",
    components: { 
        Popover, 
        PopoverButton,
        PopoverPanel, 
        Field,
        RadioGroup,
        RadioGroupLabel,
        RadioGroupOption
    },

    setup() {

        return { 
        }
    },
}
</script>