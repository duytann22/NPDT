"use client";

import Link from "next/link";
import { useContext } from "react";
import { AuthContext } from "@/context/AuthProvider";
import { logout } from "@/services/authService";

export default function Userinfo() {

  const { user, setUser } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  return (
    <div style={{ display: "flex", gap: 10 }}>

      {!user ? (
        <Link href="/login">
          Login
        </Link>
      ) : (
        <>
          <Link href="/profile">
            Profile
          </Link>

          <button onClick={handleLogout}>
            Logout
          </button>
        </>
      )}

    </div>
  );
}