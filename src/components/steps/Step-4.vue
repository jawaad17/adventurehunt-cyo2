<template>
<client-only>
    <HeaderLogo />

    <div class="w-10/12 mx-auto py-8">
        <div class="flex flex-col lg:flex-row">
            <div class="w-full lg:w-1/4 2xl:w-1/5">
                <SideBar />
            </div>

            <div class="w-full lg:w-3/4 2xl:w-4/5 lg:pl-20">
                <div class="py-8 px-5 lg:px-10 bg-white rounded-lg w-full border border-light-gray pb-20">
                    <div class="mb-10">
                        <h1 class="text-2xl font-semibold tracking-tighter">Test Your Hunt</h1>
                        <p class="text-medium-gray mb-5">You cannot move forward until you have tested your hunt.</p>

                        <p class="text-medium-gray">We strongly recommend you test this from start to finish as if you were a participant. After testing, change anything that needs fixing and test again. Once you’re done testing and ready to add your participants check the box below. Please note, no edits will be allowed after this. </p>
                    </div>

                    <form>
                        <label class="custom-checkbox">I confirm that I’ve tested this Hunt and approve of it in its entirety. I understand that no edits will be allowed after this without incurring a $500 change fee.
                            <input type="checkbox" v-model="tested" checked="checked">
                            <span class="checkmark"></span>
                        </label>
                    </form>
                </div>

                <div class="mt-5  text-right">
                    <button type="button" @click="testHunt()" class="btn btn-transparent mr-5">Test</button>
                    <button type="button" @click="continueWizard()" class="btn btn-primary">Next <i class="fas fa-arrow-right ml-5"></i></button>
                </div>
                <div class="container text-right mt-4">
                          <p style="display:none;" class="w-2/3 float-right text-sm text-gray-500">In order to test your hunt, please reset your Hunt date/time to today's date @&nbsp;7:00AM. After testing, schedule your Hunt date/time, then finalize your Hunt.</p>
              
                </div>
            </div>
        </div>

        <p class="copyright">
            Copyright {{ new Date().getFullYear() }}. Adventure Hunt. All Rights Reserved.
        </p>
    </div>


    <TransitionRoot appear :show="isOpenConfirmTestmode" as="template">
        <Dialog as="div" @close="closeConfirmTestmode">
        <div class="fixed inset-0 z-10 overflow-y-auto">
            <div class="min-h-screen px-4 text-center">
            <TransitionChild
                as="template"
                enter="duration-300 ease-out"
                enter-from="opacity-0"
                enter-to="opacity-100"
                leave="duration-200 ease-in"
                leave-from="opacity-100"
                leave-to="opacity-0"
            >
                <DialogOverlay class="fixed inset-0 bg-dark-gray opacity-70" />
            </TransitionChild>

            <span class="inline-block h-screen align-middle" aria-hidden="true">
                &#8203;
            </span>

            <TransitionChild
                as="template"
                enter="duration-300 ease-out"
                enter-from="opacity-0 scale-95"
                enter-to="opacity-100 scale-100"
                leave="duration-200 ease-in"
                leave-from="opacity-100 scale-100"
                leave-to="opacity-0 scale-95"
            >
                <div
                class="inline-block w-full max-w-screen-md p-6 my-8 text-left align-middle transition-all transform bg-white shadow-default"
                >
                <a href="#" @click="closeConfirmTestmode" class="text-white absolute -top-7 right-0">
                    <img src="@/assets/images/icon-close.svg" alt="">
                </a>

                <DialogTitle
                    as="h3"
                    class="text-xl text-brand-red font-semibold tracking-tighter leading-6 text-center mb-8"
                >
                    Hunt is now in Test Mode.
                </DialogTitle>

                <div class="challenge-categories flex flex-wrap items-center justify-center gap-4">
                    
                    <p>
                        You may now test your Hunt by using our free app, available on iOS and Android. You will login using your registered email and your Hunt password. You may test and retest your Hunt as many times as you want before proceeding.

                    </p>
                    <p>

Please note: you will not be able to skip stops while testing so give your pins plenty of space to ping as each participant's cell service is different. You need a minimum distance of 150 feet between stops. Indoor stops are also discouraged. Please double-check your work before starting your test.
                    </p>
                   
                </div>
                
                <div class="mt-4 text-center clear-both pt-10">
                    <button
                    type="button"
                    class="btn "
                    :class="{
                         'btn-transparent': redirecting, 
                         'btn-primary': !redirecting
                         }"
                    @click="confirmTestMode()"
                    
                    >
                    <span v-if="redirecting">
                        redirecting to home
                    </span>
                    <span v-else>Continue</span>
                    </button>
                </div>
                </div>
            </TransitionChild>
            </div>
        </div>
        </Dialog>
    </TransitionRoot>
</client-only>
</template>

<script>
import { ref } from 'vue'
import { Popover, PopoverButton, PopoverPanel, RadioGroup, RadioGroupLabel, RadioGroupOption, 
       Dialog,
        DialogOverlay,
        DialogTitle,
                TransitionRoot,
        TransitionChild,
} from '@headlessui/vue'
import { Field, useForm } from 'vee-validate'
import SideBar from '@/components/steps/SideBar.vue';
import { useRouter } from 'vue-router';
import { useHunt } from '@/stores/hunt';
import HeaderLogo from '@/components/steps/HeaderLogo.vue';

export default {
    name: "Step-4",
    components: {
        HeaderLogo,
        SideBar,
        Popover, 
        PopoverButton,
        PopoverPanel, 
        Field,
        RadioGroup,
        RadioGroupLabel,
        RadioGroupOption,
               Dialog,
        DialogOverlay,
        DialogTitle,
                TransitionRoot,
        TransitionChild,
    },

    setup() {
        const huntStore = useHunt();
        const router = useRouter();
        const tested = ref('')
        const isOpenConfirmTestmode = ref(false);
        const redirecting = ref(false);

        async function continueWizard() {
            if (!tested.value) {
                return alert('Please confirm that you have fully tested the Hunt.')
            }
            const ok = await huntStore.syncWizardPicked({'testmode': false, 'confirmed': true});
            if (ok) {
                const id = huntStore.getCurrentId();
                const url = `/app/view/${id}/5`;
                router.push(url);
            }

        }
        function redirectToHome() {
            const id = huntStore.getCurrentId();
            const url = `/app/view/${id}/1?testmode=1`;
            redirecting.value = true;
            location.href = url;
        }

        async function testHunt () {
            isOpenConfirmTestmode.value = true
            //router.push(url);

            const testMode = await huntStore.syncWizardPicked({'testmode': true}, ['stops']);
            
            console.log({testMode})
            if (testMode) {
                setTimeout(() => {
                    redirecting.value = true;
                }, 25000);
                setTimeout(() => {
                    redirectToHome()
                }, 30000);

            }
        }
        async function confirmTestMode() {
            redirectToHome();
        }
        function closeConfirmTestmode() {
            isOpenConfirmTestmode.value = false
        }
        return { 
            tested, continueWizard, testHunt, confirmTestMode, 
            isOpenConfirmTestmode, closeConfirmTestmode,
            redirecting
        }
    },
}
</script>