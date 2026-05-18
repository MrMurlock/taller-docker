const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export async function apiRequest(endpoint: string, options: RequestInit = {}) {
	const token = localStorage.getItem('token');
	const headers: Record<string, string> = {
		'Content-Type': 'application/json',
		...(options.headers as Record<string, string>),
	};

	if (token) {
		headers['Authorization'] = `Bearer ${token}`;
	}

	const response = await fetch(`${API_URL}${endpoint}`, {
		...options,
		headers,
	});

	if (!response.ok) {
		const error = await response.json();
		throw new Error(error.detail || 'Request failed');
	}

	return response.json();
}

export async function signup(username: string, password: string) {
	return apiRequest('/api/auth/signup', {
		method: 'POST',
		body: JSON.stringify({ username, password }),
	});
}

export async function login(username: string, password: string) {
	const data = await apiRequest('/api/auth/login', {
		method: 'POST',
		body: JSON.stringify({ username, password }),
	});
	localStorage.setItem('token', data.access_token);
	return data;
}

export async function logout() {
	localStorage.removeItem('token');
}

export async function getTodos() {
	return apiRequest('/api/todos');
}

export async function createTodo(title: string) {
	return apiRequest('/api/todos', {
		method: 'POST',
		body: JSON.stringify({ title }),
	});
}

export async function deleteTodo(id: number) {
	return apiRequest(`/api/todos/${id}`, {
		method: 'DELETE',
	});
}

export async function getUsers() {
	return apiRequest('/api/users');
}

export async function deleteUser(id: number) {
	return apiRequest(`/api/users/${id}`, {
		method: 'DELETE',
	});
}
