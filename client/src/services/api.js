import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api/user", // Your Backend URL
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;import axios from 'axios';

const apiInstance = axios.create({
    baseURL : 'http://localhost:3000/api'
});

apiInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    console.log({token});
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; // Inject token
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiInstance;