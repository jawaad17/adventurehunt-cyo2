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

			<form action="">
				<div class="form-group">
					<label for="email">Email Address</label>
					<input type="email" name="" class="form-control" />
				</div>

				<div class="form-group">
					<label for="email">Order #</label>
					<input type="text" name="" class="form-control" />
				</div>

				<input
					class="btn btn-primary w-full mt-3"
					type="submit"
					value="Login"
				/>
			</form>
		</div>

		<p class="text-medium-gray text-xs mt-auto pt-10">
			Copyright {{ new Date().getFullYear() }}. Adventure Hunt. All Rights Reserved.
		</p>
	</div>
</template>

<script>
export default {
	name: "Login",
};
</script>
