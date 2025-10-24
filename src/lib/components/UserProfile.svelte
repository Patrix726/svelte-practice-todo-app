<script lang="ts">
	import { useSession, signOut } from '$lib/auth-client';

	const session = useSession();
</script>

{#if $session.data}
	<div class="flex gap-4">
		<div class="rounded-full">
			<img src={$session.data?.user?.image} alt="profile picture" class="h-12 w-12" />
		</div>
		<button onclick={async () => await signOut()}>Sign out</button>
	</div>
{:else}
	<a href="/sign-in">Get started</a>
{/if}
