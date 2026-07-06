function Card({ children, className = "" }) {
  return (
    <div
      className={`w-full max-w-md rounded-3xl border border-white/20 bg-white/10 px-8 py-6 shadow-2xl backdrop-blur-3xl max-h-[90vh] overflow-y-auto ${className}`}
    >
      {children}
    </div>
  );
}

export default Card;