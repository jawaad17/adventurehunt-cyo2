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
                        <div class="step-line" style="height: 40%;"></div>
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

            <div class="w-full lg:w-3/4 2xl:w-4/5 lg:pl-20 create-route">
                <div class="py-8 px-5 lg:px-10 bg-white rounded-lg w-full border border-light-gray pb-20">
                    <div class="mb-5">
                        <h1 class="text-2xl font-semibold tracking-tighter">Create Your Route</h1>
                        <p class="text-medium-gray">Drag and drop to create your route.</p>
                    </div>

                    <div class="flex py-3 items-center border-b border-light-gray">
                        <div class="loc-number">1</div>
                        <div class="pr-5">
                            <p class="text-lg font-semibold tracking-tighter">La Estación Del Taco</p>
                            <p class="text-sm">125 S Main St, Salt Lake City, UT 84101, United States</p>
                        </div>
                        <div class="ml-auto text-dark-gray text-xl"><i class="fas fa-ellipsis-v"></i></div>
                    </div>

                    <div class="flex py-3 items-center border-b border-light-gray">
                        <div class="loc-number">2</div>
                        <div class="pr-5">
                            <p class="text-lg font-semibold tracking-tighter">La Estación Del Taco</p>
                            <p class="text-sm">125 S Main St, Salt Lake City, UT 84101, United States</p>
                        </div>
                        <div class="ml-auto text-dark-gray text-xl"><i class="fas fa-ellipsis-v"></i></div>
                    </div>

                    <div class="flex py-3 items-center border-b border-light-gray">
                        <div class="loc-number">3</div>
                        <div class="pr-5">
                            <p class="text-lg font-semibold tracking-tighter">La Estación Del Taco</p>
                            <p class="text-sm">125 S Main St, Salt Lake City, UT 84101, United States</p>
                        </div>
                        <div class="ml-auto text-dark-gray text-xl"><i class="fas fa-ellipsis-v"></i></div>
                    </div>

                    <div class="flex py-3 items-center border-b border-light-gray">
                        <div class="loc-number">4</div>
                        <div class="pr-5">
                            <p class="text-lg font-semibold tracking-tighter">La Estación Del Taco</p>
                            <p class="text-sm">125 S Main St, Salt Lake City, UT 84101, United States</p>
                        </div>
                        <div class="ml-auto text-dark-gray text-xl"><i class="fas fa-ellipsis-v"></i></div>
                    </div>

                    <div class="flex py-3 items-center border-b border-light-gray">
                        <div class="loc-number">5</div>
                        <div class="pr-5">
                            <p class="text-lg font-semibold tracking-tighter">La Estación Del Taco</p>
                            <p class="text-sm">125 S Main St, Salt Lake City, UT 84101, United States</p>
                        </div>
                        <div class="ml-auto text-dark-gray text-xl"><i class="fas fa-ellipsis-v"></i></div>
                    </div>
                </div>

                <div class="mt-5 flex justify-between">
                    <button type="button" class="btn-link">+ Add New Route</button>
                    <a href="#" class="btn btn-primary">Create Route</a>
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