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

  const [error, setError] = useState("");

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
      setError("");

      const data = await loginRequest(form);

      login(data);

      router.push("/dashboard");
    } catch (error) {
      console.error(error);

      setError(
        error?.error ||
          "Invalid credentials"
      );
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

        <button
          type="submit"
          disabled={loading}
        >
          {loading ? "Loading..." : "Login"}
        </button>

        {error && (
          <>
            <br />
            <br />
            <p style={{ color: "red" }}>
              {error}
            </p>
          </>
        )}
      </form>
    </div>
  );
}