import axiosInstance from "../lib/axiosInstance";

/* REGISTER */
export const register = async (data) => {
  const res = await axiosInstance.post("/auth/register", data);
  return res.data;
};

/* LOGIN */
export const login = async (data) => {
  const res = await axiosInstance.post("/auth/login", data);

  const { token, user } = res.data;

  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));

  return res.data;
};

/* LOGOUT */
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};