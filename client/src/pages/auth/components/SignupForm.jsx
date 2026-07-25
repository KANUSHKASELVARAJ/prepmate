import { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaGoogle,
  FaGithub,
} from "react-icons/fa";
import toast from "react-hot-toast";

import Input from "../../../components/common/Input";
import Button from "../../../components/common/Button";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../../services/authService";
import { useAuth } from "../../../context/AuthContext";


function SignupForm({ setIsLogin }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
const { setUser } = useAuth();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password =
        "Password must be at least 8 characters";
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword =
        "Confirm Password is required";
    } else if (
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    if (!formData.agree) {
      newErrors.agree =
        "Please accept Terms & Conditions";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const validationErrors = validate();
  setErrors(validationErrors);

  if (Object.keys(validationErrors).length > 0) return;

  setLoading(true);

  try {
    const response = await registerUser({
      fullName: formData.fullName,
      email: formData.email,
      password: formData.password,
    });

    // Save JWT token
    localStorage.setItem("token", response.data.token);

    // Save logged-in user
    setUser(response.data.user);

    toast.success("Account Created Successfully 🎉");

    // Redirect to dashboard
    navigate("/dashboard");
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Registration Failed"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Heading */}

      <div className="mb-3 text-center">
        <h2 className="text-4xl font-bold text-white">
          Create Account ✨
        </h2>

        <p className="mt-1 text-sm text-gray-300">
          Start your placement journey with PREPMATE.
        </p>
      </div>

      {/* Full Name */}

      <Input
        label="Full Name"
        name="fullName"
        placeholder="Enter your full name"
        value={formData.fullName}
        onChange={handleChange}
        icon={<FaUser />}
        error={errors.fullName}
      />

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
      />

      {/* Password */}

      <Input
        label="Password"
        name="password"
        type="password"
        placeholder="Create a password"
        value={formData.password}
        onChange={handleChange}
        icon={<FaLock />}
        error={errors.password}
      />

      {/* Confirm Password */}

      <Input
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        placeholder="Confirm your password"
        value={formData.confirmPassword}
        onChange={handleChange}
        icon={<FaLock />}
        error={errors.confirmPassword}
      />

      {/* Terms */}

      <div>
        <label className="flex items-center gap-2 text-gray-300 text-sm">
          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
            className="accent-pink-500"
          />

          I agree to the Terms & Conditions
        </label>

        {errors.agree && (
          <p className="mt-2 text-sm text-red-400">
            {errors.agree}
          </p>
        )}
      </div>

      {/* Create Account */}

      <Button
        type="submit"
        loading={loading}
      >
        Create Account
      </Button>

      {/* Divider */}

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
          className="flex items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/10 py-3 text-white backdrop-blur-xl transition hover:bg-white/20"
        >
          <FaGoogle />
          Google
        </button>

        <button
          type="button"
          className="flex items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/10 py-3 text-white backdrop-blur-xl transition hover:bg-white/20"
        >
          <FaGithub />
          GitHub
        </button>
      </div>

      {/* Bottom */}

      <p className="text-center text-gray-400">
        Already have an account?

        <button
          type="button"
            onClick={() => setIsLogin(true)}
          className="ml-2 font-semibold text-pink-400 hover:text-pink-300"
        >
          Login
        </button>
      </p>
    </form>
  );
}

export default SignupForm;