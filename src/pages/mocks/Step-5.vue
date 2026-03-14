<template>
<client-only>
	<header class="bg-white">
        <div class="w-11/12 mx-auto py-2">
            <img alt="Vue logo" src="@/assets/logo.png" width="80" />
        </div>
    </header>

    <div class="w-10/12 mx-auto py-8">
        <div class="flex flex-col lg:flex-row">
            <div class="w-full lg:w-1/4 2xl:w-1/5">
                <div class="steps">
                    <ul>
                        <div class="step-line" style="height: 80%;"></div>
                        <li class="active">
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

                        <li class="active">
                            <Popover class="relative">
                            <h3>Setup Your Stops & Clues<PopoverButton><i class="fas fa-info-circle"></i></PopoverButton></h3>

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
                                    <p>You cannot move forward until you have tested your hunt</p>
                                </PopoverPanel>
                            </transition>
                            </Popover>
                        </li>

                        <li class="active">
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
            </div>

            <div class="w-full lg:w-3/4 2xl:w-4/5 lg:pl-20">
                <div class="py-8 px-5 lg:px-10 bg-white rounded-lg w-full border border-light-gray pb-20">
                    <div class="mb-5">
                        <h1 class="text-2xl font-semibold tracking-tighter">Add Your Members</h1>
                        <p class="text-medium-gray mb-5">Add Your members’ names & email addresses</p>
                    </div>

                    <div class="w-full">
                        <div class="flex w-full gap-5">
                            <p class="font-semibold text-medium-gray w-1/4 flex-shrink-0">First Name</p>
                            <p class="font-semibold text-medium-gray w-1/4 flex-shrink-0">Last Name</p>
                            <p class="font-semibold text-medium-gray w-1/4 flex-shrink-0">Email Address</p>
                            <p class="font-semibold text-medium-gray w-1/4 flex-shrink-0"></p>
                        </div>

                        <div class="flex w-full gap-5 items-center">
                            <div class="form-group w-1/4 flex-shrink-0">
                                <input type="text" class="form-control">
                            </div>
                            <div class="form-group w-1/4 flex-shrink-0">
                                <input type="text" class="form-control">
                            </div>
                            <div class="form-group w-1/4 flex-shrink-0">
                                <input type="text" class="form-control">
                            </div>
                            <div class="form-group w-1/4 flex-shrink-0 mt-2">
                                <button><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15"><path id="Icon_material-close" data-name="Icon material-close" d="M22.5,9.011,20.989,7.5,15,13.489,9.011,7.5,7.5,9.011,13.489,15,7.5,20.989,9.011,22.5,15,16.511,20.989,22.5,22.5,20.989,16.511,15Z" transform="translate(-7.5 -7.5)" fill="#9da5ad"/></svg></button>
                            </div>
                        </div>

                        <div class="flex w-full gap-5 items-center">
                            <div class="form-group w-1/4 flex-shrink-0">
                                <input type="text" class="form-control">
                            </div>
                            <div class="form-group w-1/4 flex-shrink-0">
                                <input type="text" class="form-control">
                            </div>
                            <div class="form-group w-1/4 flex-shrink-0">
                                <input type="text" class="form-control">
                            </div>
                            <div class="form-group w-1/4 flex-shrink-0 mt-2">
                                <button><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15"><path id="Icon_material-close" data-name="Icon material-close" d="M22.5,9.011,20.989,7.5,15,13.489,9.011,7.5,7.5,9.011,13.489,15,7.5,20.989,9.011,22.5,15,16.511,20.989,22.5,22.5,20.989,16.511,15Z" transform="translate(-7.5 -7.5)" fill="#9da5ad"/></svg></button>
                            </div>
                        </div>

                        <div class="flex w-full gap-5 items-center">
                            <div class="form-group w-1/4 flex-shrink-0">
                                <input type="text" class="form-control">
                            </div>
                            <div class="form-group w-1/4 flex-shrink-0">
                                <input type="text" class="form-control">
                            </div>
                            <div class="form-group w-1/4 flex-shrink-0">
                                <input type="text" class="form-control">
                            </div>
                            <div class="form-group w-1/4 flex-shrink-0 mt-2">
                                <button><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15"><path id="Icon_material-close" data-name="Icon material-close" d="M22.5,9.011,20.989,7.5,15,13.489,9.011,7.5,7.5,9.011,13.489,15,7.5,20.989,9.011,22.5,15,16.511,20.989,22.5,22.5,20.989,16.511,15Z" transform="translate(-7.5 -7.5)" fill="#9da5ad"/></svg></button>
                            </div>
                        </div>

                        <div>
                            <button class="btn-link">+ Add Another</button>
                            <span class="font-semibold mx-2 text-medium-gray">or</span>
                            <button class="btn-link">Upload CSV File</button>
                        </div>
                    </div>
                </div>

                <div class="mt-5 text-right">
                    <button type="button" class="btn btn-primary">Next <i class="fas fa-arrow-right ml-5"></i></button>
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