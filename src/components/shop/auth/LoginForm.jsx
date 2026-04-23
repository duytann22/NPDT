"use client";

import { useState, useContext } from "react";
import { useRouter } from "next/navigation";

import { login } from "@/services/authService";
import { validateLogin } from "@/utils/validators";
import { AuthContext } from "@/context/AuthProvider";

export default function LoginForm() {

  const router = useRouter();
  const { setUser } = useContext(AuthContext);

  const [username, setUsername] = useState("");
  const [pass, setPass] = useState("");

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {

    e.preventDefault();

    const validateErrors = validateLogin({ username, pass });

    setErrors(validateErrors);

    if (Object.keys(validateErrors).length > 0) return;

    try {

      setLoading(true);

      const res = await login({ username, pass });

      setUser(res.user);

      router.push("/");

    } catch (error) {

      setErrors({ message: "Login failed" });

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <div className="bg-white p-8 rounded shadow w-[400px]">

        <h2 className="text-xl font-bold mb-6 text-center">
          Login
        </h2>

        {errors.message && (
          <p className="text-red-500">{errors.message}</p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <div>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="border p-2 w-full rounded"
            />

            {errors.username && (
              <p className="text-red-500 text-sm">{errors.username}</p>
            )}
          </div>

          <div>
            <input
              type="password"
              placeholder="Password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="border p-2 w-full rounded"
            />

            {errors.pass && (
              <p className="text-red-500 text-sm">{errors.pass}</p>
            )}
          </div>

          <button
            type="submit"
            className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          >
            {loading ? "Loading..." : "Login"}
          </button>

        </form>

      </div>

    </div>

  );

}