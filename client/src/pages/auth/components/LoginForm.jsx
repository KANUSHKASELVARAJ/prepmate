import { useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";
import toast from "react-hot-toast";

import Input from "../../../components/common/Input";
import Button from "../../../components/common/Button";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../../services/authService";
import { useAuth } from "../../../context/AuthContext";


function LoginForm({ setIsLogin }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
const { setUser } = useAuth();

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function validate() {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    return newErrors;
  }

  const handleSubmit = async (e) => {
  e.preventDefault();

  const validationErrors = validate();
  setErrors(validationErrors);

  if (Object.keys(validationErrors).length > 0) return;

  setLoading(true);

  try {
    const response = await loginUser({
      email: formData.email,
      password: formData.password,
    });

    // Save JWT
    localStorage.setItem("token", response.data.token);

    // Save User
    setUser(response.data.user);

    toast.success("Login Successful 🚀");

    navigate("/dashboard");
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Login Failed"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Heading */}
      <div>
        <h2 className="text-4xl font-bold text-white">
          Welcome Back 👋
        </h2>

        <p className="mt-3 text-gray-300">
          Continue your placement journey with AI-powered learning.
        </p>
      </div>

      {/* Email */}
      <Input
        label="Email Address"
        name="email"
        type="email"
        placeholder="Enter your email"
        value={formData.email}
        onChange={handleChange}
        icon={<FaEnvelope />}
        error={errors.email}
        required
      />

      {/* Password */}
      <Input
        label="Password"
        name="password"
        type="password"
        placeholder="Enter your password"
        value={formData.password}
        onChange={handleChange}
        icon={<FaLock />}
        error={errors.password}
        required
      />

      {/* Remember */}
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-gray-300">
          <input
            type="checkbox"
            name="remember"
            checked={formData.remember}
            onChange={handleChange}
            className="accent-pink-500"
          />
          Remember me
        </label>

        <button
          type="button"
          className="text-pink-400 hover:text-pink-300 transition"
        >
          Forgot Password?
        </button>
      </div>

      {/* Login */}
      <Button type="submit" loading={loading}>
        Login →
      </Button>

      <div className="flex items-center gap-4">
  <div className="h-px flex-1 bg-white/20"></div>

  <span className="text-xs uppercase tracking-widest text-gray-400 whitespace-nowrap">
    OR CONTINUE WITH
  </span>

  <div className="h-px flex-1 bg-white/20"></div>
</div>

      {/* Social Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          className="rounded-2xl border border-white/20 bg-white/10 py-3 text-white backdrop-blur-xl transition hover:bg-white/20"
        >
          Google
        </button>

        <button
          type="button"
          className="rounded-2xl border border-white/20 bg-white/10 py-3 text-white backdrop-blur-xl transition hover:bg-white/20"
        >
          GitHub
        </button>
      </div>

      {/* Signup */}
      <p className="text-center text-gray-400">
        Don't have an account?{" "}
       <button
  type="button"
  onClick={() => setIsLogin(false)}
  className="font-semibold text-pink-400 hover:text-pink-300"
>
  Sign Up
</button>
      </p>
    </form>
  );
}

export default LoginForm;