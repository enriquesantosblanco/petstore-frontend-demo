import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const getPetsByStatus = (status) =>
  api.get(`/pet/findByStatus?status=${status}`).then((r) => r.data);

export const getPetById = (id) =>
  api.get(`/pet/${id}`).then((r) => r.data);

export const getInventory = () =>
  api.get('/store/inventory').then((r) => r.data);

export const getOrderById = (id) =>
  api.get(`/store/order/${id}`).then((r) => r.data);
