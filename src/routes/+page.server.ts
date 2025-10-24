import { auth } from '$lib/auth';
import { redirect, type Actions } from '@sveltejs/kit';
import { fail } from 'assert';

export async function load() {}

export const actions = {
	signup: async ({ request }) => {
		const data = await request.formData();
		const email = data.get('email')?.toString();
		const password = data.get('password')?.toString();
		const name = data.get('name')?.toString();

		if (!email) return fail('Email is required');
		if (!password) return fail('Password is required');
		if (!name) return fail('Name is required');

		const response = await auth.api.signUpEmail({
			body: {
				email,
				password,
				name
			}
		});

		if (response.user) {
			redirect(303, '/todos');
		} else {
			fail('Internal server error');
		}
	},
	signin: async ({ request }) => {
		const data = await request.formData();
		const email = data.get('email')?.toString();
		const password = data.get('password')?.toString();

		if (!email) return fail('Email is required');
		if (!password) return fail('Password is required');

		const response = await auth.api.signInEmail({
			body: {
				email,
				password
			}
		});

		if (response.user) {
			redirect(303, '/todos');
		} else {
			fail('Internal server error');
		}
	}
} satisfies Actions;
