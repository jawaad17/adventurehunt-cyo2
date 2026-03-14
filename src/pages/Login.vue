<template>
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
				p-8
				bg-white
				rounded-lg
				w-full
				max-w-sm
				flex flex-col
				items-center
				shadow-default
				my-auto
			"
		>
			<div class="mb-5">
				<img alt="Vue logo" src="@/assets/logo.png" />
			</div>

			<form @submit="onSubmit">
				<div class="form-group">
					<label for="email">Email Address</label>
					<Field type="email" name="email" class="form-control" />
				</div>

				<div class="form-group">
					<label for="email">Order #</label>
					<Field type="text" name="password" class="form-control" />
				</div>

				<Btn :isLoading="isLoading" class="btn btn-primary w-full mt-3"
					type="submit">Login</Btn>
			</form>
		</div>

		<p class="text-medium-gray text-xs mt-auto pt-10">
			Copyright {{ new Date().getFullYear() }}. Adventure Hunt. All Rights Reserved.
		</p>
	</div>
</template>

<script>
	import Btn from '@/components/Btn.vue'
  import { useAuth } from '@/stores/auth';
  import { Field, useForm } from 'vee-validate';
  import { useRouter, useRoute } from 'vue-router';
	import { waitFor } from '@/hooks/helpers';
	import { ref } from 'vue';
  
  export default {
    components: {
      Field, Btn
    },
    setup() {
      const auth = useAuth();
      const { handleSubmit, errors } = useForm();
      const router = useRouter();
      const route = useRoute();
			const isLoading = ref(false);
      const onSubmit = handleSubmit(async (data) => {
				isLoading.value = true;
				console.log('submitting ...')
				await waitFor(10);

        var to = '/app';
        if (route.query.path) {
          to = route.query.path;
        }
				try {
					const ok = await auth.doLogin(data);
					isLoading.value = false;
					if (ok) {
						router.push(to)
					}
				} catch (e) {
					isLoading.value = false;
					const message = e.message || 'Unable to login at this time.'
					alert(message)
				}
      })
  
      return {
        errors, isLoading,
        onSubmit
      };
    }
  }
  </script>