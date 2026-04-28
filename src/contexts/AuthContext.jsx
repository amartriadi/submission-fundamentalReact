import { createContext, useState } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));

  function loginSuccess(data) {
    localStorage.setItem("token", data.accessToken);
    setToken(data.accessToken);
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
  }

  return <AuthContext.Provider value={{ token, loginSuccess, logout }}>{children}</AuthContext.Provider>;
}
