import axios from "axios";
const api = axios.create({ baseURL: "http://localhost:3000/" });
api.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error)
);
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);
const registerUser = (userData) => api.post("/auth/register", userData);
const loginUser = (userData) => api.post("/auth/login", userData);


const getProduct = ({ queryKey }) =>
  api.get(`/products?page=${queryKey[1]}&limit=${queryKey[2]}&name=${queryKey[3]}`);

const deleteProduct = (id) => api.delete(`/products/${id}`);

const createProduct = (data) => api.post("/products", data);
const updateProduct = (id, data) => api.put(`/products/${id}`, data);
export {
  createProduct,
  deleteProduct,
  getProduct,
  loginUser,
  registerUser,
  updateProduct,
};
