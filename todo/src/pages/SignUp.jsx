import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Signup = () => {
  const { signup } = useContext(AuthContext);
  const [Email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signup(Email, password);
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <form onSubmit={handleSubmit} className="border p-6 rounded shadow-md w-96">
        <h2 className="text-2xl mb-4 font-bold">Sign Up</h2>
        <input type="email" placeholder="Email" value={Email} onChange={e=>setEmail(e.target.value)} className="w-full border p-2 mb-4 rounded" required/>
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full border p-2 mb-4 rounded" required/>
        <button className="bg-blue-600 text-white w-full p-2 rounded">Sign Up</button>
      </form>
    </div>
  );
};

export default Signup;
