function Button({
  children,
  type = "button",
  variant = "primary",
  loading = false,
  disabled = false,
  onClick,
  className = "",
}) {
 const baseStyle =
"w-full rounded-2xl py-4 font-semibold transition-all duration-300";

  const variants = {
    primary:
"bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-600 text-white shadow-xl hover:scale-[1.02] hover:shadow-pink-500/40",
    secondary:
"bg-white/10 border border-white/20 text-white hover:bg-white/20",
    outline:
      "border border-blue-600 text-blue-600 hover:bg-blue-50",
  };

  return (
    <button
      type={type}
      disabled={loading || disabled}
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${className}`}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}

export default Button;