<script lang="ts">
	import { enhance } from '$app/forms';
	const data = $props();
	let form = $state<'sign-in' | 'sign-up'>('sign-in');
	$inspect(data);
</script>

<div class="absolute inset-0 m-auto flex h-96 w-[500px] flex-col gap-4 rounded-xl p-8">
	<div class="flex flex-col items-center">
		<h1 class="text-2xl">Welcome to TODO APP Svelte Edition</h1>
		<h3 class="text-xl">created by yours truly</h3>
	</div>
	{#if form === 'sign-in'}
		<form method="post" class="flex flex-col gap-4" action="?/signin">
			<div class="flex flex-col gap-2">
				<label for="email">Email</label>
				<input type="email" id="email" name="email" />

				<label for="password">Password</label>
				<input type="password" id="password" name="password" />
			</div>

			<button
				type="submit"
				class="w-full rounded-xl bg-blue-600 p-4 text-center text-white hover:bg-blue-800"
				>Submit</button
			>
		</form>
	{:else}
		<form method="post" class="flex flex-col gap-4" action="?/signup" use:enhance>
			<div class="flex flex-col gap-2">
				<label for="name">Name</label>
				<input type="text" id="name" name="name" />

				<label for="email">Email</label>
				<input type="email" id="email" name="email" />

				<label for="password">Password</label>
				<input type="password" id="password" name="password" />
			</div>

			<button
				type="submit"
				class="w-full rounded-xl bg-blue-600 p-4 text-center text-white hover:bg-blue-800"
				>Submit</button
			>
		</form>
	{/if}
	<button onclick={() => (form = form === 'sign-in' ? 'sign-up' : 'sign-in')}>
		or <span class="cursor-pointer text-blue-700 underline hover:underline-offset-4"
			>{form === 'sign-in' ? 'Sign-Up' : 'Sign-In'}</span
		>
	</button>
</div>
