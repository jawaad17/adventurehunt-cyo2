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

                        <li>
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

                        <li>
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

                        <li>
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

                        <li>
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
                <div class="py-8 px-5 lg:px-10 bg-white rounded-lg w-full border border-light-gray">
                    <div class="mb-5">
                        <h1 class="text-2xl font-semibold tracking-tighter">Add your hunt info</h1>
                        <p class="text-medium-gray">Name your Hunt, choose start date & time, set Hunt password.</p>
                    </div>

                    <form>
                        <div class="flex flex-col lg:flex-row gap-8 mb-5">
                            <div class="w-full lg:w-1/2">
                                <div class="form-group">
                                    <label for="huntName">Name your Hunt</label>
                                    <Field type="text" name="huntName" class="form-control" />
                                    <small>i.e. “Sales & Marketing Adventure Hunt” or “Dad’s birthday Treasure Hunt”</small>
                                </div>
                            </div>

                            <div class="w-full lg:w-1/2">
                                <div class="form-group">
                                    <label for="huntDate">Set your event start date & time</label>
                                    <Field type="date" name="huntDate" class="form-control" />
                                    <small>You can change this later</small>
                                </div>
                            </div>
                        </div>

                        <div class="flex flex-col lg:flex-row gap-8 mb-5">
                            <div class="w-full lg:w-1/2">
                                <div class="form-group">
                                    <label for="huntPassword">Set Hunt Password</label>
                                    <Field type="password" name="huntPassword" class="form-control" />
                                    <small>Your group will use this to login to the app and access the Hunt</small>
                                </div>
                            </div>

                            <div class="w-full lg:w-1/2">
                                <div class="form-group">
                                    <label for="huntLocation">Allow location reading or enter Zip code of event</label>
                                    <Field type="text" name="huntLocation" class="form-control" />
                                </div>
                            </div>
                        </div>

                        <div class="flex flex-col lg:flex-row gap-8">
                            <div class="w-full lg:w-1/2">
                                <div class="form-group">
                                    <RadioGroup v-model="challengeVerification">
                                        <RadioGroupLabel>Challenge Verification</RadioGroupLabel>
                                        <div class="mt-5">
                                            <RadioGroupOption v-slot="{ checked }" value="honor" class="cursor-pointer">
                                                <div class="flex mb-3">
                                                    <div class="mr-5 pt-1">
                                                        <svg v-if="checked" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
                                                            <g id="Ellipse_7" data-name="Ellipse 7" fill="#fff" stroke="#dc3d3d" stroke-width="1">
                                                                <circle cx="10" cy="10" r="10" stroke="none"/>
                                                                <circle cx="10" cy="10" r="9.5" fill="none"/>
                                                            </g>
                                                            <g id="Ellipse_9" data-name="Ellipse 9" transform="translate(4 4)" fill="#dc3d3d" stroke="#dc3d3d" stroke-width="1">
                                                                <circle cx="6" cy="6" r="6" stroke="none"/>
                                                                <circle cx="6" cy="6" r="5.5" fill="none"/>
                                                            </g>
                                                        </svg>
                                                        <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
                                                            <g id="Ellipse_10" data-name="Ellipse 10" fill="#fff" stroke="#d3d7e0" stroke-width="1">
                                                                <circle cx="10" cy="10" r="10" stroke="none"/>
                                                                <circle cx="10" cy="10" r="9.5" fill="none"/>
                                                            </g>
                                                        </svg>
                                                        <!-- <span :class="checked ? 'bg-blue-200' : ''">Startup</span> -->
                                                    </div>
                                                    <div>
                                                        <p class="font-medium text-lg tracking-tighter">Honor System – Recommended</p>
                                                        <small>Teams will automatically be approved when they submit that they’ve completed the required challenges.</small>
                                                    </div>
                                                </div>
                                            </RadioGroupOption>
                                            <RadioGroupOption v-slot="{ checked }" value="strict" class="cursor-pointer">
                                                <div class="flex mb-3">
                                                    <div class="mr-5 pt-1">
                                                        <svg v-if="checked" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
                                                            <g id="Ellipse_7" data-name="Ellipse 7" fill="#fff" stroke="#dc3d3d" stroke-width="1">
                                                                <circle cx="10" cy="10" r="10" stroke="none"/>
                                                                <circle cx="10" cy="10" r="9.5" fill="none"/>
                                                            </g>
                                                            <g id="Ellipse_9" data-name="Ellipse 9" transform="translate(4 4)" fill="#dc3d3d" stroke="#dc3d3d" stroke-width="1">
                                                                <circle cx="6" cy="6" r="6" stroke="none"/>
                                                                <circle cx="6" cy="6" r="5.5" fill="none"/>
                                                            </g>
                                                        </svg>
                                                        <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
                                                            <g id="Ellipse_10" data-name="Ellipse 10" fill="#fff" stroke="#d3d7e0" stroke-width="1">
                                                                <circle cx="10" cy="10" r="10" stroke="none"/>
                                                                <circle cx="10" cy="10" r="9.5" fill="none"/>
                                                            </g>
                                                        </svg>
                                                        <!-- <span :class="checked ? 'bg-blue-200' : ''">Startup</span> -->
                                                    </div>
                                                    <div>
                                                        <p class="font-medium text-lg tracking-tighter">Strict</p>
                                                        <small>Requires you or someone in your group to manually review and approve all challenges to ensure no cheating. We recommend 1 verifier per 10 teams if this option is chosen.</small>
                                                    </div>
                                                </div>
                                            </RadioGroupOption>
                                        </div>
                                    </RadioGroup>
                                </div>
                            </div>

                            <div class="w-full lg:w-1/2" v-show="challengeVerification === 'strict'">
                                <div class="form-group">
                                    <label for="huntVerification">Verification Email</label>
                                    <Field type="text" name="huntVerification" class="form-control" />
                                    <small>When teams submit for verification of challenges, an email will be sent to this address to review and approve or deny. Teams will not be able to move forward until approved.</small>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>

                <div class="mt-5 text-right">
                    <a href="#" class="btn btn-primary">Next <i class="fas fa-arrow-right ml-5"></i></a>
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