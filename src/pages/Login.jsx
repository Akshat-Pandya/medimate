import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ setIsLoggedIn }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const TEST_MODE = true; // ✅ Change to false for real API calls

  const handleLogin = async (e) => {
    e.preventDefault();

    if (TEST_MODE) {
      // 🚀 Test mode: Skip API and log in instantly
      console.log("Test Login:", { email, password });
      setIsLoggedIn(true);
      navigate("/predict");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/login", { // ✅ your API URL
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error("Login failed");
      }

      const data = await response.json();
      console.log("Login Success:", data);

      // Save token if provided
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      // ✅ Update login state
      setIsLoggedIn(true);

      // ✅ Redirect to landing page
      navigate("/predict");
    } catch (error) {
      console.error("Login Error:", error);
      alert("Invalid email or password");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded-lg shadow-lg w-96"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-4 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-4 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button
          type="submit"
          className="bg-brightColor text-white px-4 py-2 rounded-md w-full hover:bg-hoverColor transition"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
