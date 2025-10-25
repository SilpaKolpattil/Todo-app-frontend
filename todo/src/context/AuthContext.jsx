import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axiosConfig";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setUser({ token });
  }, []);

  const signup = async (Email, password) => {
    const res = await axios.post("/auth/register", { Email, password });
    alert(res.data.message);
    navigate("/login");
  };

  const login = async (Email, password) => {
    const res = await axios.post("/auth/login", { Email, password });
    localStorage.setItem("token", res.data.token);
    setUser({ token: res.data.token });
    alert("Login successful!");
    navigate("/todos");
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
