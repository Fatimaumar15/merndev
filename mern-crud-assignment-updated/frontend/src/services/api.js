import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:5000/api',
});

export const getItems = async () => (await api.get('/items')).data;
export const getItemById = async (id) => (await api.get(`/items/${id}`)).data;
export const createItem = async (payload) => (await api.post('/items', payload)).data;
export const updateItem = async (id, payload) => (await api.put(`/items/${id}`, payload)).data;
export const deleteItem = async (id) => (await api.delete(`/items/${id}`)).data;

export default api;
