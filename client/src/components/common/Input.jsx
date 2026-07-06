import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Input({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  icon,
  error,
  required = false,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const inputType =
    type === "password"
      ? showPassword
        ? "text"
        : "password"
      : type;

  return (
    <div className="w-full">
      {/* Label */}
      {label && (
        <label
          htmlFor={name}
          className="mb-2 block text-sm font-medium text-gray-300"
        >
          {label}
          {required && (
            <span className="ml-1 text-pink-400">*</span>
          )}
        </label>
      )}

      {/* Input Container */}
      <div
        className={`flex items-center rounded-2xl border backdrop-blur-xl transition-all duration-300
        ${
          error
            ? "border-red-400 bg-red-400/10"
            : "border-white/20 bg-white/10 focus-within:border-pink-400 focus-within:ring-2 focus-within:ring-pink-400/30"
        }`}
      >
        {/* Left Icon */}
        {icon && (
          <div className="px-4 text-gray-400">
            {icon}
          </div>
        )}

        {/* Input */}
        <input
          id={name}
          name={name}
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full bg-transparent py-4 pr-4 text-white placeholder:text-gray-400 outline-none"
        />

        {/* Password Toggle */}
        {type === "password" && (
          <button
            type="button"
            onClick={() =>
              setShowPassword(!showPassword)
            }
            className="px-4 text-gray-400 transition hover:text-pink-400"
          >
            {showPassword ? (
              <FaEyeSlash />
            ) : (
              <FaEye />
            )}
          </button>
        )}
      </div>

      {/* Error */}
      {error && (
        <p className="mt-2 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;