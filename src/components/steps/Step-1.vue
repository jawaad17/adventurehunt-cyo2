<template>
<client-only>
    <HeaderLogo />

    <form @submit="onSubmit">
    <div class="w-10/12 mx-auto py-8">

        <div class="flex">
            <div class="w-full lg:w-1/5">
              <SideBar />
            </div>

            <div class="w-full lg:w-4/5 lg:pl-20">
            <div v-if="showTestingDone" 
                class="py-8 px-5 lg:px-10 mb-4 bg-white rounded-lg w-full border-2 border-light-gray">
                    <div class="mb-5">
                        <h1 class="text-2xl font-semibold tracking-tighter">Hunt testing completed.
                         </h1>
                        <p class="text-medium-gray">You have completed a full route testing of the hunt. Click the button below to retest the hunt.</p>
                        <p class="mt-5">
                            <button @click="resetTestHunt" class="btn btn-primary">
                                Retest 
                            </button>
                        </p>
                    </div>
            </div>        
                <div class="py-8 px-5 lg:px-10 bg-white rounded-lg w-full border border-light-gray">
                    <div class="mb-5">
                        <h1 class="text-2xl font-semibold tracking-tighter">Add your hunt info
                            <span v-if="huntData.my_status == 'testmode'" title="To test, download the Adventure Hunt app for iOS or Android and login using your email nd password you just set up." class="float-right bg-red text-white py-1 px-2 rounded text-xs font-bold ml-1">Test mode</span>
                            <span v-if="huntData.my_status == 'steps_completed'" title="Hunt finalized." class="float-right bg-red text-white py-1 px-2 rounded text-xs font-bold ml-1">Finalized</span>
                        </h1>
                        <p class="text-medium-gray">Name your Hunt, choose start date & time, set Hunt password.</p>
                    </div>

                    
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
                                    <label style="display:block;" for="huntDate">Set your event start date & time</label>
                                    <Field type="date" name="huntDate" class="form-control" style="width:38%;" />&nbsp;
                                    <Field as="select" name="huntDate_h" class="form-control" style="width:17%; font-size: 0.96em;">
                                        <option value=""></option>
                                        <option value="01">01</option>
                                        <option value="02">02</option>
                                        <option value="03">03</option>
                                        <option value="04">04</option>
                                        <option value="05">05</option>
                                        <option value="06">06</option>
                                        <option value="07">07</option>
                                        <option value="08">08</option>
                                        <option value="09">09</option>
                                        <option value="10">10</option>
                                        <option value="11">11</option>
                                        <option value="12">12</option>
                                    </Field> : 
                                    <Field as="select"  name="huntDate_m" class="form-control" style="width:17%;  font-size: 0.96em;">
                                        <option value=""></option>
                                        <option value="00">00</option>
                                        <option value="05">05</option>
                                        <option value="10">10</option>
                                        <option value="15">15</option>
                                        <option value="20">20</option>
                                        <option value="25">25</option>
                                        <option value="30">30</option>
                                        <option value="35">35</option>
                                        <option value="40">40</option>
                                        <option value="45">45</option>
                                        <option value="50">50</option>
                                        <option value="55">55</option>
                                    </Field>&nbsp;
                                    <Field as="select"  name="huntDate_a" class="form-control" style="width:17%; font-size: 0.96em;">
                                        <option value=""></option>
                                        <option value="AM">AM</option>
                                        <option value="PM">PM</option>
                                    </Field>
                                    <small style="display:block;">You can change this later</small>
                                </div>
                            </div>
                            
                        </div>

                        <div class="flex flex-col lg:flex-row gap-8 mb-5">
                            <div class="w-full lg:w-1/2">
                                <div class="form-group">
                                    <label for="huntPassword">Set Hunt Password</label>
                                    <Field type="text" name="huntPassword" class="form-control" />
                                    <small>Your group will use this to login to the app and access the Hunt</small>
                                </div>
                            </div>

                            <div class="w-full lg:w-1/2">
                                <div class="form-group">
                                    <label for="huntLocation">Enter Zip code of event</label>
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
                                            <RadioGroupOption v-slot="{ checked }"  value="honor" name="huntHonor" class="cursor-pointer">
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
                                            <RadioGroupOption v-slot="{ checked }" value="strict"  name="huntHonor" class="cursor-pointer">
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
                                    <Field type="text" name="huntVerificationEmail" class="form-control" />
                                    <small>When teams submit for verification of challenges, an email will be sent to this address to review and approve or deny. Teams will not be able to move forward until approved.</small>
                                </div>
                            </div>
                        </div>
                    
                </div>

                <div class="mt-5 text-right">
                    <Btn type="submit" 
                        :isLoading="isLoading"
                        @click="saveForNow = true"
                        class="btn btn-transparent mr-4">Save for now</Btn>

                    <Btn v-if="huntData.my_status == 'steps_completed'" 
                        :isLoading="isLoading" 
                        type="submit" class="btn btn-primary">Save Hunt Details <i class="fas fa-save ml-5"></i></Btn>

                    
                    <Btn v-else type="submit" 
                        :isLoading="isLoading" 
                        class="btn btn-primary">Next <i class="fas fa-arrow-right ml-5"></i></Btn>
                </div>
            </div>

        </div>

        <p class="copyright">
            Copyright {{ new Date().getFullYear() }}. Adventure Hunt. All Rights Reserved.
        </p>
    </div>
  </form>
</client-only>
</template>

<script>
import Btn from '@/components/Btn.vue'
import { ref, watch } from 'vue'
import { Popover, PopoverButton, PopoverPanel, RadioGroup, RadioGroupLabel, RadioGroupOption, } from '@headlessui/vue'
import { Field, useForm } from 'vee-validate'
import { useHunt } from '@/stores/hunt';
import { waitFor } from '@/hooks/helpers';
import SideBar from '@/components/steps/SideBar.vue';
import HeaderLogo from '@/components/steps/HeaderLogo.vue';
import logic from '@/hooks/app/wizard/step1';
import { useRouter } from 'vue-router';


export default {

  components: {
      Btn,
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
    const hunt = useHunt();
    const router = useRouter();
    const isLoading = ref(false);
    const saveForNow = ref(false);
    //console.log('eee', hunt.getCurrentId(), hunt.$state.currentHunt.hunt.race_id);
    const challengeVerification = ref('honor');

    const huntData = hunt.$state.currentHunt.hunt;
    if (huntData) {
        challengeVerification.value = huntData.cyo_vtype;
    }
    const { handleSubmit, errors } = useForm({
      initialValues: logic.initVal(),
    });

    console.log('huntData', huntData.my_status)

    const onSubmit = handleSubmit(async (data) => {
        isLoading.value = true;
        const id = hunt.getCurrentId();
        var url = `/app/view/${id}/2/a`;
        if (saveForNow.value === true) {
            data.saveForNow = true;
        }
        data.huntVerificationType = challengeVerification.value;
        const ok = await logic.process(data, huntData.my_status);
        
        //console.log('wwwww', data);
        await waitFor(600);
        if (huntData.my_status == 'steps_completed') {
            url = '/app';
        }
        
        isLoading.value = false;
        if (ok) {
            if (saveForNow.value === true) {
                //console.log('>>>>>', saveForNow.value)
                url = '/app';
                saveForNow.value = false;
            }
            
            //redirect to step2-a
            router.push(url);
        }
    })

    const resetTestHunt = async (ev) => {
        ev.preventDefault();
        const ok = await hunt.resetTestHunt();
        console.log({ok})
        alert('Hunt has been reset. You can retest.');
        if (ok) showTestingDone.value = false;
    }

    const showTestingDone = ref(false);
    if (huntData.my_status == 'testmode' && huntData.race_stats?.is_finished == true) {
        showTestingDone.value = true;
    }

    return {
        saveForNow,
        huntData, isLoading,
        challengeVerification,
        onSubmit,
        resetTestHunt, showTestingDone
    }
  },
}
</script>