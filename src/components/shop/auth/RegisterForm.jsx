"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { register } from "@/services/authService";
import { validateRegister } from "@/utils/validators";

export default function RegisterForm() {

  const router = useRouter();

  const [username, setUsername] = useState("");
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm_pass, setConfirm_pass] = useState("");

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validateErrors = validateRegister({
      username,
      fullname,
      email,
      pass,
      confirm_pass,
    });

    setErrors(validateErrors);

    if (Object.keys(validateErrors).length > 0) return;

    try {
      setLoading(true);

      let data = {
        username,
        fullname,
        email,
        pass,
      };

      let res = await register(data);
      console.log(res);

      setSuccess("Đăng ký thành công!");

      setTimeout(() => {
        router.push("/login");
      }, 1500);

    } catch (e) {
      setErrors({ message: e.response?.data?.error || "Register failed" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <div className="bg-white p-8 rounded-lg shadow-md w-[400px]">

        <h2 className="text-2xl font-bold text-center mb-6">
          Đăng ký tài khoản
        </h2>

        {errors.message && (
          <p className="text-red-500 mb-3">{errors.message}</p>
        )}

        {success && (
          <p className="text-green-500 mb-3">{success}</p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/* Username */}
          <div>
            <input
              type="text"
              placeholder="Tên đăng nhập"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border p-2 rounded"
            />
            {errors.username && (
              <p className="text-red-500 text-sm">{errors.username}</p>
            )}
          </div>

          {/* Fullname */}
          <div>
            <input
              type="text"
              placeholder="Họ và tên"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              className="w-full border p-2 rounded"
            />
            {errors.fullname && (
              <p className="text-red-500 text-sm">{errors.fullname}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border p-2 rounded"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}
          </div>

          {/* pass */}
          <div>
            <input
              type="pass"
              placeholder="Mật khẩu"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="w-full border p-2 rounded"
            />
            {errors.pass && (
              <p className="text-red-500 text-sm">{errors.pass}</p>
            )}
          </div>

          {/* Confirm pass */}
          <div>
            <input
              type="pass"
              placeholder="Nhập lại mật khẩu"
              value={confirm_pass}
              onChange={(e) => setConfirm_pass(e.target.value)}
              className="w-full border p-2 rounded"
            />
            {errors.confirm_pass && (
              <p className="text-red-500 text-sm">
                {errors.confirm_pass}
              </p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition"
          >
            {loading ? "Đang xử lý..." : "Đăng ký"}
          </button>

        </form>

      </div>

    </div>
  );
}