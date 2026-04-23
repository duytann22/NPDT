import axiosInstance from "../axiosInstance.js";

// ===============================
// 1. Lấy danh sách sản phẩm
// ===============================
export const getProducts = async (params = {}) => {
  const res = await axiosInstance.get("/products", {
    params: params
  });
  return res.data;
};

// ===============================
// 2. Lấy thông tin chi tiết của sản phẩm theo ID
// ===============================
export const getProductById = async (id) => {
  const res = await axiosInstance.get(`/products/${id}`);
  return res.data;
};

// ===============================
// 3. Thêm một sản phẩm mới
// ===============================
export const createProduct = async (data) => {
  // Lấy token từ localStorage
  const token = localStorage.getItem("token");

  // Kiểm tra token có tồn tại không
  if (!token) {
    throw new Error("Token is missing or invalid.");
  }

  // Gửi yêu cầu POST với token trong header Authorization
  const res = await axiosInstance.post("/products", data, {
    headers: {
      Authorization: `Bearer ${token}`  // Gửi token trong header
    }
  });

  return res.data;
};

// ===============================
// 4. Cập nhật thông tin sản phẩm
// ===============================
export const updateProduct = async (id, data) => {
  const res = await axiosInstance.put(`/products/${id}`, data);
  return res.data;
};

// ===============================
// 5. Xóa sản phẩm (soft delete)
// ===============================
export const deleteProduct = async (id) => {
  const res = await axiosInstance.delete(`/products/${id}`);
  return res.data;
};

// ===============================
// 6. Lấy các sản phẩm mới nhất
// ===============================
export const getNewProducts = async (limit = 10) => {
  const res = await axiosInstance.get("/products/new", {
    params: { limit }
  });
  return res.data;
};

// ===============================
// 7. Lấy các sản phẩm bán chạy
// ===============================
export const getBestSellerProducts = async (limit = 5) => {
  const res = await axiosInstance.get("/products/best-seller", {
    params: { limit }
  });
  return res.data;
};

// ===============================
// 8. Lấy các sản phẩm liên quan
// ===============================
export const getRelatedProducts = async (id, limit = 5) => {
  const res = await axiosInstance.get(`/products/${id}/related`, {
    params: { limit }
  });
  return res.data;
};