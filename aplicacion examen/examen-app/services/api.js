import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// Tu IP 192.168.0.132 es correcta según tu ipconfig
const API_URL = 'http://192.168.0.132:8080/api';

const api = axios.create({
    baseURL: API_URL,
});

// Interceptor para adjuntar el token JWT en cada petición
api.interceptors.request.use(async (config) => {
    const token = await SecureStore.getItemAsync('userToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// --- AUTENTICACIÓN ---

export const loginUsuario = async (data) => {
    const res = await api.post('/auth/login', data);
    if (res.data.token) {
        // Guardamos el token para que el interceptor lo use
        await SecureStore.setItemAsync('userToken', res.data.token);
    }
    return res;
};

export const registrarUsuario = (data) => api.post('/auth/registrar', data);

// --- FUNCIONES CRUD (Corregidas con "Examen") ---

// 1. Listar: Usamos "Examen" con mayúscula
export const getProductos = () => api.get('/Examen/listar');

// 2. Buscar: Corregido para que coincida con el RequestMapping del controlador
export const buscarProducto = (nombre) => api.get(`/Examen/buscar?nombre=${nombre}`);

// 3. Crear: Apunta a /Examen/guardar
export const crearProducto = (data) => api.post('/Examen/guardar', data);

// 4. Actualizar: IMPORTANTE. Usamos el método PUT y pasamos el ID en la URL
// Cambiamos de /guardar a /actualizar/${id}
export const actualizarProducto = (data) => api.put(`/Examen/actualizar/${data.id}`, data);

// 5. Eliminar: Corregido a /Examen/eliminar
export const eliminarProducto = (id) => api.delete(`/Examen/eliminar/${id}`);

export default api;