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
                        <h3>{{ item.name }}
                            <PopoverButton @mouseout="close(item)" @mouseover="open(item)"><i class="fas fa-info-circle"></i></PopoverButton></h3>

                        <transition
                            enter-active-class="transition duration-200 ease-out"
                            enter-from-class="translate-y-1 opacity-0"
                            enter-to-class="translate-y-0 opacity-100"
                            leave-active-class="transition duration-150 ease-in"
                            leave-from-class="translate-y-0 opacity-100"
                            leave-to-class="translate-y-1 opacity-0"
                        >
                            <PopoverPanel  v-if="item.open" static class="tooltip">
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
			Copyright {{ new Date().getFullYear() }}. Adventure Hunt. All Rights Reserved.
		</p>
	</div>
</client-only>
</template>

<script>
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/vue'
import { ref } from 'vue'

export default {

    components: { Popover, PopoverButton, PopoverPanel},
    props: ['id'],
    setup() {
        function open(item) {
           item.open = true
        }

        function close (item) {
            item.open = false
        }

        const steps = ref([
            {
            name: 'Add Your Hunt (event) Info',
            description: 'Name your Hunt, choose start date & time, set Hunt password',
            open: false
            },
            {
            name: 'Setup Your Stops and Clues',
            description: 'We offer thousands of existing stops and clues plus plenty of tips to guide you to create your own',
            open: false
            },
            {
            name: 'Add Your Challenges',
            description: 'We have over 100 to choose from, or you can add your own',
            open: false
            },
            {
            name: 'Test Your Hunt',
            description: 'Before releasing your Hunt live to your group, you are required to test it.',
            open: false
            },
            {
            name: 'Add Your Group Members',
            description: 'Names & emails',
            open: false
            },
        ]);
        return {
            open, close, steps
        }
    },
}
</script>