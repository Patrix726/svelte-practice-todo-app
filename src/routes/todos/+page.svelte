<script lang="ts">
	import { enhance } from '$app/forms';
	let { data } = $props();
	let formOpen = $state(false);
</script>

<div class="flex items-center justify-between">
	<h1 class="text-2xl">Todos</h1>
	<button onclick={() => (formOpen = true)}>+ New</button>
</div>

<div class="flex flex-col items-center justify-center gap-2">
	{#each data.todos as todo (todo.id)}
		<div class="flex w-full justify-between rounded-xl border border-gray-200 bg-gray-50 px-8 py-4">
			<div class="flex flex-col">
				<h4 class="text-lg text-gray-900">{todo.title}</h4>
				{#if todo.description}
					<p class="text-sm text-gray-600">{todo.description}</p>
				{/if}
			</div>
			<form
				action="?/delete"
				method="post"
				use:enhance={({ formData }) => {
					const todos = data.todos.filter((todo) => todo.id !== formData.get('id')?.toString());

					data = { ...data, todos };
				}}
			>
				<input type="hidden" value={todo.id} name="id" />
				<button id="delete-button">Delete</button>
			</form>
		</div>
	{/each}
</div>

{#if formOpen}
	<dialog
		open={formOpen}
		class="fixed inset-0 m-auto h-96 w-96 rounded-lg bg-white p-4 backdrop-brightness-50"
	>
		<form
			method="POST"
			action="?/create"
			class="mx-auto flex max-w-96 flex-col justify-center gap-4"
			use:enhance={() => {
				formOpen = false;
			}}
		>
			<div class="flex flex-col">
				<label for="title"> Todo Title </label>
				<input type="text" id="title" name="title" />

				<label for="description"> Description </label>
				<input type="text" id="description" name="description" />
			</div>
			<button>Create Todo</button>
		</form>
	</dialog>
{/if}

<style>
	#delete-button {
		color: red;
		background-color: transparent;
	}
</style>
