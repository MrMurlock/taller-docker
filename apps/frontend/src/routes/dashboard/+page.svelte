<script lang="ts">
	import { onMount } from 'svelte';
	import { getTodos, createTodo, deleteTodo, logout } from '$lib/api';

	let todos = $state<any[]>([]);
	let newTodoTitle = $state('');
	let error = $state('');

	onMount(async () => {
		await loadTodos();
	});

	async function loadTodos() {
		error = '';
		try {
			todos = await getTodos();
		} catch (e) {
			error = e instanceof Error ? e.message : 'Failed to load todos';
		}
	}

	async function handleCreate() {
		error = '';
		if (!newTodoTitle.trim()) return;
		try {
			await createTodo(newTodoTitle);
			newTodoTitle = '';
			await loadTodos();
		} catch (e) {
			error = e instanceof Error ? e.message : 'Failed to create todo';
		}
	}

	async function handleDelete(id: number) {
		error = '';
		try {
			await deleteTodo(id);
			await loadTodos();
		} catch (e) {
			error = e instanceof Error ? e.message : 'Failed to delete todo';
		}
	}

	async function handleLogout() {
		logout();
		window.location.href = '/';
	}
</script>

<h1>My Todos</h1>
{#if error}
	<p style="color: red;">{error}</p>
{/if}
<form onsubmit={(e) => { e.preventDefault(); handleCreate(); }}>
	<input type="text" bind:value={newTodoTitle} placeholder="New todo..." />
	<button type="submit">Add</button>
</form>
<ul>
	{#each todos as todo}
		<li>
			{todo.title}
			<button onclick={() => handleDelete(todo.id)}>Delete</button>
		</li>
	{/each}
</ul>
<a href="/admin">Admin Dashboard</a>
<button onclick={handleLogout}>Logout</button>

<style>
	form {
		margin-bottom: 20px;
	}
	form input {
		padding: 8px;
		margin-right: 10px;
	}
	ul {
		list-style: none;
		padding: 0;
	}
	li {
		padding: 10px;
		margin-bottom: 5px;
		background: #f5f5f5;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	li button {
		padding: 5px 10px;
		cursor: pointer;
	}
</style>
