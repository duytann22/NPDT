import axiosInstance from "../lib/axiosInstance";

// Tạo đơn hàng
export const createOrder = async (data) => {
  const res = await axiosInstance.post("/orders", data);
  return res.data;
};

// Lấy danh sách đơn
export const getOrders = async () => {
  const res = await axiosInstance.get("/orders");
  return res.data;
};

// Lấy chi tiết đơn
export const getOrderById = async (id) => {
  const res = await axiosInstance.get(`/orders/${id}`);
  return res.data;
};

// Cập nhật trạng thái
export const updateOrder = async (id, data) => {
  const res = await axiosInstance.put(`/orders/${id}`, data);
  return res.data;
};

// Xóa đơn
export const deleteOrder = async (id) => {
  const res = await axiosInstance.delete(`/orders/${id}`);
  return res.data;
};