import { createAuthClient } from 'better-auth/svelte'; // make sure to import from better-auth/svelte

export const { signIn, signOut, getSession, signUp, useSession } = createAuthClient({
	baseURL: 'http://localhost:5173'
});
