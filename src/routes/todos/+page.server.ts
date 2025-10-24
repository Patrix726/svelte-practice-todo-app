import prisma from '$lib/prisma';
import type { Actions } from '@sveltejs/kit';
import { fail } from 'assert';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ request, locals }) => {
	const user = locals?.user;
	const todos = await prisma.todo.findMany({
		where: {
			userId: {
				equals: user?.id
			}
		}
	});

	console.log('todos', todos);
	return { todos };
};

export const actions = {
	create: async ({ request, locals }) => {
		const data = await request.formData();
		const title = data.get('title')?.toString();
		const description = data.get('description')?.toString();

		if (!title) return fail('invalid value for title');

		const todo = await prisma.todo.create({
			data: {
				title,
				description,
				userId: locals?.user?.id
			}
		});

		return { todo };
	},
	delete: async ({ request }) => {
		const data = await request.formData();

		const id = data.get('id')?.toString();

		if (!id) return fail('id required to delete');

		await prisma.todo.delete({
			where: {
				id
			}
		});

		return null;
	},
	toggle: async () => {}
} satisfies Actions;
