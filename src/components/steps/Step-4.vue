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
            Copyright 2021. Adventure Hunt. All Rights Reserved.
        </p>
    </div>
</client-only>
</template>

<script>
import { ref } from 'vue'
import { Popover, PopoverButton, PopoverPanel, RadioGroup, RadioGroupLabel, RadioGroupOption, } from '@headlessui/vue'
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
        RadioGroupOption
    },

    setup() {
        const huntStore = useHunt();
        const router = useRouter();
        const tested = ref('')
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
        async function testHunt () {
            const id = huntStore.getCurrentId();
            const testMode = await huntStore.syncWizardPicked({'testmode': true}, ['stops']);
            const url = `/app/view/${id}/1?testmode=1`;
            console.log({testMode})
            if (testMode) {
                alert('Hunt details saved for testing.');
                location.href = url;
            }
            //router.push(url);
        }
        return { 
            tested, continueWizard, testHunt
        }
    },
}
</script>