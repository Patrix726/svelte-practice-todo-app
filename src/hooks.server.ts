import { building } from '$app/environment';
import { auth } from '$lib/auth';
import { redirect } from '@sveltejs/kit';
import { svelteKitHandler } from 'better-auth/svelte-kit';

export async function handle({ event, resolve }) {
	if (event.route.id?.startsWith('/todos')) {
		const session = await auth.api.getSession({
			headers: event.request.headers
		});

		if (session) {
			event.locals.session = session?.session;
			event.locals.user = session?.user;

			return svelteKitHandler({ event, resolve, auth, building });
		} else {
			redirect(307, '/');
		}
	} else {
		return svelteKitHandler({ event, resolve, auth, building });
	}
}
