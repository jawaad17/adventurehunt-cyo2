<template>
<client-only>
	<div
		class="
			flex flex-col
			w-11/12
            mx-auto
			min-h-screen
			items-center
			justify-center
			py-8
		"
	>
		<div
			class="
				py-8
                px-5
                lg:px-8
				bg-white
				rounded-lg
                w-full
                max-w-screen-md
				flex flex-col
				items-center
				shadow-default
				my-auto
			"
		>
			<div class="mb-5">
				<img alt="Vue logo" src="@/assets/logo.png" />
			</div>

            <h1 class="text-2xl font-semibold tracking-tighter text-center mb-5 max-w-xl">Create an epic Treasure Hunt or Scavenger Hunt for your group in <span class="text-3xl text-brand-red">5 easy steps:</span></h1>

            <div class="steps">
                <ul class="static">
                    <li v-for="item in steps" :key="item.name">
                        <Popover class="relative">
                        <h3>{{ item.name }} <PopoverButton><i class="fas fa-info-circle"></i></PopoverButton></h3>

                        <transition
                            enter-active-class="transition duration-200 ease-out"
                            enter-from-class="translate-y-1 opacity-0"
                            enter-to-class="translate-y-0 opacity-100"
                            leave-active-class="transition duration-150 ease-in"
                            leave-from-class="translate-y-0 opacity-100"
                            leave-to-class="translate-y-1 opacity-0"
                        >
                            <PopoverPanel class="tooltip">
                                <p>{{ item.description }}</p>
                            </PopoverPanel>
                        </transition>
                        </Popover>
                    </li>
                </ul>
            </div>

            <p class="mt-5 mb-10 w-full max-w-xs">
                <router-link :to="`/app/view/${id}/1`" class="btn btn-primary w-full block">Get Started</router-link>
            </p>

		</div>

		<p class="text-medium-gray text-xs mt-auto pt-10">
			Copyright 2021. Adventure Hunt. All Rights Reserved.
		</p>
	</div>
</client-only>
</template>

<script>
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/vue'

export default {

    components: { Popover, PopoverButton, PopoverPanel},
    props: ['id'],
    setup() {
        return {
        steps: [
            {
            name: 'Add Your Hunt (event) Info',
            description: 'Name your Hunt, choose start date & time, set Hunt password',
            },
            {
            name: 'Setup Your Stops, Clues & Challenges',
            description: 'We offer thousands of existing stops and clues plus plenty of tips to guide you to create your own',
            },
            {
            name: 'Add Your Challenges',
            description: 'We have over 100 to choose from, or you can add your own',
            },
            {
            name: 'Test Your Hunt',
            description: 'Before releasing your Hunt live to your group, you are required to test it.',
            },
            {
            name: 'Add Your Group Members',
            description: 'Names & emails',
            },
        ],
        }
    },
}
</script>