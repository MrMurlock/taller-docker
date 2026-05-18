<script lang="ts">
	import { login } from '$lib/api';

	let username = $state('');
	let password = $state('');
	let error = $state('');

	async function handleSubmit() {
		error = '';
		try {
			await login(username, password);
			window.location.href = '/dashboard';
		} catch (e) {
			error = e instanceof Error ? e.message : 'Login failed';
		}
	}
</script>

<h1>Login</h1>
{#if error}
	<p style="color: red;">{error}</p>
{/if}
<form onsubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
	<div>
		<label for="username">Username:</label>
		<input type="text" id="username" bind:value={username} required />
	</div>
	<div>
		<label for="password">Password:</label>
		<input type="password" id="password" bind:value={password} required />
	</div>
	<button type="submit">Login</button>
</form>
<p><a href="/signup">Don't have an account? Sign up</a></p>

<style>
	form {
		max-width: 300px;
	}
	div {
		margin-bottom: 15px;
	}
	label {
		display: block;
		margin-bottom: 5px;
	}
	input {
		width: 100%;
		padding: 8px;
		box-sizing: border-box;
	}
	button {
		padding: 10px 20px;
		cursor: pointer;
	}
</style>
