import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// In development, use your PC's local IP address instead of localhost for physical devices/Android emulator
// e.g., 'http://192.168.1.100:8000/api' or 'http://10.0.2.2:8000/api' for Android Emulator
// export const BASE_URL = 'http://127.0.0.1:8000/api';
export const BASE_URL = 'https://women-safety-backend-uvh6.onrender.com/api';


const api = axios.create({
    baseURL: BASE_URL,
});

// Request interceptor to add JWT token
api.interceptors.request.use(
    async (config) => {                     
        const token = await AsyncStorage.getItem('access_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;
