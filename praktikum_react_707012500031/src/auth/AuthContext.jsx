
import { createContext, useContext, useEffect, useState } from "react";
import { apiRequest } from "../api/client";

const AuthContext = createContext(null);

// Mengambil data user dari localStorage
function getSavedUser() {
  const savedUser = localStorage.getItem("user");

  if (!savedUser) return null;

  try {
    return JSON.parse(savedUser);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() =>
    localStorage.getItem("access_token")
  );

  const [user, setUser] = useState(getSavedUser);

  // Menghapus sesi login
  function clearSession() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
  }

  // Memeriksa token ke GET /auth/me setiap kali token berubah
  useEffect(() => {
    if (!token) return;

    apiRequest("/auth/me")
      .then((me) => {
        localStorage.setItem("user", JSON.stringify(me));
        setUser(me);
      })
      .catch((err) => {
        if (err.status === 401) {
          clearSession();
        }
      });
  }, [token]);

  // Menghapus sesi otomatis jika backend membalas 401
  useEffect(() => {
    window.addEventListener("auth:expired", clearSession);

    return () => {
      window.removeEventListener("auth:expired", clearSession);
    };
  }, []);

  // Fungsi login
  function login(accessToken, userData) {
    localStorage.setItem("access_token", accessToken);
    localStorage.setItem("user", JSON.stringify(userData));

    setToken(accessToken);
    setUser(userData);
  }

  // Fungsi logout
  async function logout() {
    try {
      // Menghapus token Sanctum melalui POST /auth/logout
      await apiRequest("/auth/logout", {
        method: "POST",
      });
    } catch {
      // Sesi lokal tetap dihapus jika request gagal
    } finally {
      clearSession();
    }
  }

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook untuk menggunakan AuthContext
export function useAuth() {
  return useContext(AuthContext);
}
