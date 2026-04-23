"use client";

import { createContext, useContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

  }, []);

  return (

    <AuthContext.Provider value={{ user, setUser }}>

      {children}

    </AuthContext.Provider>

  );

};

// hook useAuth để dùng ở các component
export const useAuth = () => {

  return useContext(AuthContext);

};