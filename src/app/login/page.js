"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { loginRequest } from "../../services/auth.service";
import useAuthStore from "../../store/authStore";

export default function LoginPage() {
  const router = useRouter();

  const login = useAuthStore((state) => state.login);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const data = await loginRequest(form);

      localStorage.setItem("token", data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );
      
      login(data);

      router.push("/dashboard");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.error || "Login error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Login Salon</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <br />
        <br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <br />
        <br />

        <button type="submit">
          {loading ? "Loading..." : "Login"}
        </button>
      </form>
    </div>
  );
}