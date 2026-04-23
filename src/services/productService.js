import axiosInstance from "../lib/axiosInstance";

// CREATE PRODUCT
export const createProduct = async (data) => {
  const res = await axiosInstance.post("/products", data);
  return res.data;
};

// GET PRODUCTS
export const getProducts = async (params) => {
  const res = await axiosInstance.get("/products", { params });
  return res.data;
};

// GET PRODUCT BY ID
export const getProductById = async (id) => {

  const res = await axiosInstance.get(`/products/${id}`);

  return res.data;

};

// UPDATE PRODUCT
export const updateProduct = async (id, data) => {
  const res = await axiosInstance.put(`/products/${id}`, data);
  return res.data;
};

// DELETE PRODUCT
export const deleteProduct = async (id) => {
  const res = await axiosInstance.delete(`/products/${id}`);
  return res.data;
};