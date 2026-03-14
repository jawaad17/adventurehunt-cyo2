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

            <h1 class="text-2xl font-semibold tracking-tighter text-center mb-5 max-w-xl">
                Stop {{verifyLib.store.data.stop.ordinal}}: {{verifyLib.store.data.stop.clue}}
            </h1>
            <h2 class="text-xl font-semibold tracking-tighter text-center mb-5 max-w-xl">
                {{verifyLib.store.data.race.title}} - Team {{verifyLib.store.data.team.name}}
            </h2>

            <div class="steps">
                
            </div>

            <p class="mt-5 mb-10 w-full max-w-xs">
                <router-link :to="`/app/view/${id}/1`" class="btn btn-primary w-full block">Get Started</router-link>
            </p>
  <p>{{JSON.stringify(verifyLib.store.data)}}</p>
		</div>

		<p class="text-medium-gray text-xs mt-auto pt-10">
			Copyright {{ new Date().getFullYear() }}. Adventure Hunt. All Rights Reserved.
		</p>
	</div>
</client-only>
</template>
<script>
import { challengeVerificationLib } from '@/hooks/app/challenge-verification';
import { useRouteParams } from '@/hooks/route-params';

export default {

  setup() {
  
    const id = useRouteParams('id', async (upId) => {
      id.vaue = upId;
    });

    const team = useRouteParams('tid', async (teamId) => {
        team.value = teamId;
    });

    const stop = useRouteParams('sid', async (stopId) => {
        stop.value = stopId;
    });

    const verifyLib = challengeVerificationLib;
    verifyLib.init(id.value, team.value, stop.value);

    return {
      verifyLib, id, team, stop
    }


  }
}
</script>