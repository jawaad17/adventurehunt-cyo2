<template>
                  <div
		class="
			flex flex-col
			w-11/12
            mx-auto
			xmin-h-screen
			items-center
			justify-center
			py-5
		"
	>
    <div
			class="
				py-5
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
        
        <h1 class="text-2xl font-semibold tracking-tighter text-center mb-5 max-w-xl">
            Setup Your Stops, Clues &amp; Challenges
        </h1>

            <div class="steps2">
                <ul class="static">
                    <li>
                        <h3>
                            <i class="fas fasw fa-map"></i>
                            Each stop is a location you will direct your group members to using a clue that hints or guides them there. 

                        </h3>
                    </li>
                    <li>
                        <h3>
                            <i class="fas fasw fa-map-marked"></i>
                            When they get there, our app will read that they’ve arrived and show them what challenges they need to complete before unlocking the next clue.

                        </h3>
                    </li>
                    <li>
                        <h3>
                            <i class="fas fasw fa-map-signs"></i>
                            We suggest 3-10 stops. We’ll walk you through it step-by-step now.
                        </h3>
                    </li>
                </ul>
            </div>

            <p class="mt-5 mb-10 w-full max-w-xs">
                <router-link :to="`/app/view/${id}/2/b`" class="btn btn-primary w-full block">Continue <i class="fas fa-arrow-right ml-5"></i></router-link>
            </p>
</div>
</div>
</template>
<style>
    i.fasw {
        font-size: 1.5rem !important;
        margin-right: 18px;
        display: block;
        float: left;
        height: 30px;
        margin-top: .5rem;
    }
</style>
<script>
export default {
  props: ['id'],
  setup () {
    return {}
  }
}
</script>