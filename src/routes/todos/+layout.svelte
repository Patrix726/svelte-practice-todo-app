<script lang="ts">
	let { children } = $props();
</script>

<main class="mx-auto flex w-[800px] flex-col gap-4 p-4 font-sans text-gray-900">
	{@render children?.()}
</main>
