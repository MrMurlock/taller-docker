<script lang="ts">
	import { onMount } from 'svelte';
	import { getUsers, deleteUser, logout } from '$lib/api';

	let users = $state<any[]>([]);
	let error = $state('');

	onMount(async () => {
		await loadUsers();
	});

	async function loadUsers() {
		error = '';
		try {
			users = await getUsers();
		} catch (e) {
			error = e instanceof Error ? e.message : 'Failed to load users';
		}
	}

	async function handleDelete(id: number) {
		error = '';
		if (!confirm('Are you sure you want to delete this user?')) return;
		try {
			await deleteUser(id);
			await loadUsers();
		} catch (e) {
			error = e instanceof Error ? e.message : 'Failed to delete user';
		}
	}

	async function handleLogout() {
		logout();
		window.location.href = '/';
	}
</script>

<h1>Admin Dashboard</h1>
{#if error}
	<p style="color: red;">{error}</p>
{/if}
<table>
	<thead>
		<tr>
			<th>ID</th>
			<th>Username</th>
			<th>Admin</th>
			<th>Created</th>
			<th>Actions</th>
		</tr>
	</thead>
	<tbody>
		{#each users as user}
			<tr>
				<td>{user.id}</td>
				<td>{user.username}</td>
				<td>{user.is_admin ? 'Yes' : 'No'}</td>
				<td>{new Date(user.created_at).toLocaleDateString()}</td>
				<td>
					<button onclick={() => handleDelete(user.id)}>Delete</button>
				</td>
			</tr>
		{/each}
	</tbody>
</table>

<a href="/dashboard">Back to Dashboard</a>
<button onclick={handleLogout}>Logout</button>

<style>
	table {
		width: 100%;
		border-collapse: collapse;
		margin-bottom: 20px;
	}
	th, td {
		padding: 10px;
		text-align: left;
		border-bottom: 1px solid #ddd;
	}
	th {
		background: #f5f5f5;
	}
	button {
		padding: 5px 10px;
		cursor: pointer;
	}
</style>
