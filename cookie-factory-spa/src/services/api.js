import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 8000
});

export const getGeneradores = () =>
  api.get('/generadores').then(response => response.data);

export const getGeneradorById = id =>
  api.get(`/generadores/${id}`).then(response => response.data);

export const crearGenerador = generador =>
  api.post('/generadores', generador).then(response => response.data);

export const actualizarGenerador = (id, generador) =>
  api.put(`/generadores/${id}`, generador).then(response => response.data);

export const eliminarGenerador = id =>
  api.delete(`/generadores/${id}`).then(response => response.data);
