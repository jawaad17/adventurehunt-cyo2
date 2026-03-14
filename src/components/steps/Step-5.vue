<template>
<client-only>
    <HeaderLogo />

    <div class="w-10/12 mx-auto py-8">
        <div class="flex flex-col lg:flex-row">
            <div class="w-full lg:w-1/4 2xl:w-1/5">
                <SideBarFinal />
            </div>

            <div class="w-full lg:w-3/4 2xl:w-4/5 lg:pl-20">
                <div class="py-8 px-5 lg:px-10 bg-white rounded-lg w-full border border-light-gray pb-20">
                    <div class="mb-5">
                        <h1 class="text-2xl font-semibold tracking-tighter">Add Your Members</h1>
                        <p class="text-medium-gray mb-5">Add Your members’ names & email addresses (up to {{playerLib.maxPlayers()}} members)</p>
                    </div>

                    <div class="w-full">
                        <div class="flex w-full gap-5">
                            <p class="font-semibold text-medium-gray w-1/4 flex-shrink-0">First Name <span v-if="!playerLib.initDone">(Loading...)</span></p>
                            <p class="font-semibold text-medium-gray w-1/4 flex-shrink-0">Last Name</p>
                            <p class="font-semibold text-medium-gray w-1/4 flex-shrink-0">Email Address</p>
                            <p class="font-semibold text-medium-gray w-1/4 flex-shrink-0">
                            </p>
                        </div>
                        
                        
                        <div v-for="(player, idx) in playerLib.store.players" :key="idx"
                        class="flex w-full gap-5 items-center"
                        :class="{'has-issue': player.ok != undefined && player.ok == false, 'opacity-75': player.order_info}"
                        >
                            <div class="form-group w-1/4 flex-shrink-0">
                                <input type="text" :value="player.firstname"
                                class="form-control" :placeholder="`Player `+ (idx+1)"
                                :readonly="!!player.order_info"
                                @keyup="!player.order_info && playerLib.add(idx, {firstname: $event.target.value})">
                            </div>
                            <div class="form-group w-1/4 flex-shrink-0">
                                <input type="text" :value="player.lastname"
                                class="form-control"
                                :readonly="!!player.order_info"
                                @keyup="!player.order_info && playerLib.add(idx, {lastname: $event.target.value})">
                            </div>
                            <div class="form-group w-1/4 flex-shrink-0" >
                                <input type="text" :value="player.email" class="form-control"
                                :readonly="!!player.order_info"
                                @keyup="!player.order_info && playerLib.add(idx, {email: $event.target.value})" @blur="!player.order_info && playerLib.check(idx)">
                            </div>
                            <div class="form-group w-1/4 flex-shrink-0 mt-2">
                                <button v-if="!player.order_info" type="button" @click="playerLib.remove(idx)"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15"><path id="Icon_material-close" data-name="Icon material-close" d="M22.5,9.011,20.989,7.5,15,13.489,9.011,7.5,7.5,9.011,13.489,15,7.5,20.989,9.011,22.5,15,16.511,20.989,22.5,22.5,20.989,16.511,15Z" transform="translate(-7.5 -7.5)" fill="#9da5ad"/></svg></button>
                            </div>
                        </div>



                        <div :class="{hidden: playerLib.playersComplete() }">
                            <p>
                                <button class="btn-link" :class="{disabled: playerLib.playersComplete() }"
                                @click="playerLib.addAnother()">+ Add Another</button>
                                <span class="font-semibold mx-2 text-medium-gray">or</span>
                                <button @click="showUpload = true" class="btn-link">Upload CSV File</button>
                            </p>
                            <div class="mt-4" :class="{hidden: !showUpload }">
                                <input type="file" @change="playerLib.onFileChange($event)">
                                <p style="font-size: 14px" class="mt-4">Please make sure the the CSV file has the headers: <em>Email, First Name, Last Name</em></p>
            
                            </div>
                        </div>

                        
                    </div>
                </div>

                <div class="mt-5 text-right">
                    <Btn type="button" :isLoading="isLoading" @click="save" class="btn btn-primary">
                        <span v-if="huntIsFinalized">Save Members, continue to Teams</span>
                        <span v-else>Save Members, continue to Teams</span>


                        </Btn>
                      <!--  
                    <Btn type="button" :isLoading="isLoading" @click="save" class="btn btn-primary">
                        <span v-if="huntIsFinalized">Save Hunt Members</span>
                        <span v-else>Save and Finalize Hunt</span>


                        </Btn>
                        -->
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
import { ref, onMounted } from 'vue'
import { Popover, PopoverButton, PopoverPanel, RadioGroup, RadioGroupLabel, RadioGroupOption, } from '@headlessui/vue'
import { Field, useForm } from 'vee-validate'
import HeaderLogo from '@/components/steps/HeaderLogo.vue';
import { playerLib } from '@/hooks/app/players';
import Btn from '@/components/Btn.vue'
import { useRouter } from 'vue-router';
import SideBarFinal from '@/components/steps/SideBarFinal.vue';
export default {
    name: "Step-5",
    components: {
        SideBarFinal,
        Btn,
        HeaderLogo,
        Popover, 
        PopoverButton,
        PopoverPanel, 
        Field,
        RadioGroup,
        RadioGroupLabel,
        RadioGroupOption
    },

    setup() {
        const showUpload = ref(false);
        const router = useRouter();
        const isLoading = ref(false);
        onMounted(() => {
            console.log('~!~ mounted')
            playerLib.init();
        })
        const hunt = playerLib.huntStore.$state.currentHunt.hunt;
        const huntIsFinalized = (hunt.my_status == 'steps_completed') ? true : false;
        console.log('players', playerLib.store.players)
        const save = async () => {
            isLoading.value = true;
            const ok =  await playerLib.syncPlayers();
            
            isLoading.value = false;
            const hunt = playerLib.huntStore.$state.currentHunt.hunt;
            console.log('saving', ok, hunt)
            const url = `/app/view/${hunt.race_id}/5t`;
            if (ok) {
                //alert('Hunt details finalized.');
                //location.href = url;


                router.push(url);
            }

        }
        const baseurl = `/app/view/${hunt.race_id}/`;
        


        return { 
            playerLib, showUpload, save, isLoading, huntIsFinalized,
            baseurl
        }
    },
}
</script>