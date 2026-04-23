import axiosInstance from "@/lib/axiosInstance";

// GET ALL
export const getCategories = async () => {
  const res = await axiosInstance.get("/categories?trash=0");
  return res.data;
};

// GET BY ID
export const getCategoryById = async (id) => {
  const res = await axiosInstance.get(`/categories/${id}`);
  return res.data;
};

// CREATE
export const createCategory = async (data) => {
  const res = await axiosInstance.post("/categories", data);
  return res.data;
};

// UPDATE
export const updateCategory = async (id, data) => {
  const res = await axiosInstance.put(`/categories/${id}`, data);
  return res.data;
};

// DELETE
export const deleteCategory = async (id) => {
  const res = await axiosInstance.delete(`/categories/${id}`);
  return res.data;
};