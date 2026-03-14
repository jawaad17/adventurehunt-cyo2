<template>
<client-only>
	<header class="bg-white w-full px-5 lg:w-40 lg:h-screen lg:fixed flex flex-row lg:flex-col items-center justify-between lg:justify-start">
        <div class="py-5">
            <img alt="Vue logo" src="@/assets/logo.png" width="80" />
        </div>

        <div class="lg:mt-10 hidden lg:block">
            <ul class="nav">
                <li class="active">
                    <a href="#">
                        <img src="@/assets/images/icon-list.svg" alt="">
                    </a>
                </li>
                <li>
                    <a href="#">
                        <img src="@/assets/images/icon-faq.svg" alt="">
                    </a>
                </li>
            </ul>
        </div>

        <div class="mt-auto py-5 settings-btn hidden lg:block">
            <a href="#">
                <img src="@/assets/images/icon-settings.svg" alt="">
            </a>
        </div>
    </header>

    <div class="w-full lg:pl-40 min-h-screen flex flex-col">
        <div class="px-5 lg:px-10 py-5">
            <div class="breadcrumbs mb-10">
                <a href="#">My Custom Hunts</a>
                <div class="mx-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="6.454" height="10" viewBox="0 0 6.454 10">
                        <path id="Icon_awesome-angle-right" data-name="Icon awesome-angle-right" d="M7.974,12.278,3.726,16.526a.747.747,0,0,1-1.059,0L1.96,15.82a.747.747,0,0,1,0-1.059L4.972,11.75,1.96,8.738a.747.747,0,0,1,0-1.059l.7-.712a.747.747,0,0,1,1.059,0l4.249,4.249A.748.748,0,0,1,7.974,12.278Z" transform="translate(-1.74 -6.746)" fill="#9da5ad"/>
                    </svg>
                </div>
                <span>Create Your Own Hunt</span>
            </div>
            <div class="mb-10">
                <h1 class="text-4xl uppercase font-bold font-display">Hello, Jane!</h1>
                <p class="text-medium-gray">Ready to create your own hunt?</p>
            </div>

            <div>
                <h2 class="text-2xl font-semibold tracking-tighter mb-5">My Custom Hunts</h2>

                <div class="overflow-scroll">
                    <table class="w-full hunts-list">
                        <thead>
                            <tr>
                                <td>Title</td>
                                <td>Hunt Date</td>
                                <td>No. Of Participants</td>
                                <td>Actions</td>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>The Geller Cup</td>
                                <td>2021-02-23 to 2021-07-21</td>
                                <td>5</td>
                                <td>
                                    <div class="text-center">
                                        <a href="#">
                                            <i class="far fa-edit"></i>
                                        </a>
                                    </div>
                                </td>
                            </tr>

                            <tr>
                                <td>Team Building 2021</td>
                                <td>2021-02-23 to 2021-07-21</td>
                                <td>5</td>
                                <td>
                                    <div class="text-center">
                                        <a href="#">
                                            <i class="far fa-edit"></i>
                                        </a>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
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

export default {
    name: "Step-1",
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
        const challengeVerification = ref('honor')

        return { 
            challengeVerification
        }
    },
}
</script>