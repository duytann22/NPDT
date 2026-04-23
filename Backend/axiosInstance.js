import axios from "./node_modules/axios/dist/esm/axios.js";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000/api", // API backend
  timeout: 5000, // timeout 5s
  headers: {
    "Content-Type": "application/json"
  }
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const errorData = {
      message: error.response?.data?.message || "Server error",
      status: error.response?.status || 500,
      data: error.response?.data || null
    };

    return Promise.reject(errorData);
  }
);

export default axiosInstance;