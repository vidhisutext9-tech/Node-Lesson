import axios from "axios";
import { API_BASE_URL } from "../utils/constants";

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("ecom_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error?.[0]?.msg ||
      error?.message ||
      "Something went wrong";
    return Promise.reject(new Error(message));
  },
);

export const authApi = {
  register: (payload) => api.post("/user/register", payload),
  login: (payload) => api.post("/user/login", payload),
  profile: () => api.get("/user/profile"),
  updateProfile: (payload) => api.put("/user/update", payload),
  logout: () => api.get("/user/logout"),
};

export const productApi = {
  all: () => api.get("/product/all"),
  single: (id) => api.get(`/product/${id}`),
  create: (payload) => api.post("/product/add", payload),
  update: (id, payload) => api.put(`/product/${id}`, payload),
  remove: (id) => api.delete(`/product/${id}`),
};

export const cartApi = {
  all: () => api.get("/cart/all"),
  add: (payload) => api.post("/cart/add", payload),
  remove: (productId) => api.delete(`/cart/product/${productId}`),
};

export const orderApi = {
  all: () => api.get("/order/all"),
  adminAll: () => api.get("/order/admin/all"),
  create: (payload) => api.post("/order/add", payload),
  updateStatus: (payload) => api.put("/order/status", payload),
};

export const wishlistApi = {
  add: (payload) => api.post("/wishlist/add", payload),
};

export const adminApi = {
  users: () => api.get("/admin/all/user"),
  removeUser: (id) => api.delete(`/admin/user/${id}`),
  updateRole: (id, role) => api.put(`/admin/user/${id}/role`, { role }),
};

export default api;
