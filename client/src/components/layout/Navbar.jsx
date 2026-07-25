import {
  FaSearch,
  FaBell,
  FaUserCircle,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#020617]/90 backdrop-blur-xl">
      <div className="flex items-center justify-between px-8 py-5">
        {/* Left */}
        <div>
          <h1 className="text-3xl font-bold text-white">
            Welcome Back 👋
          </h1>

          <p className="mt-1 text-gray-400">
            Keep preparing and stay consistent.
          </p>
        </div>

        {/* Right */}
        <div className="flex items-center gap-5">
          {/* Search */}
          <div className="relative hidden md:block">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="Search..."
              className="w-72 rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-white outline-none placeholder:text-gray-400"
            />
          </div>

          {/* Notification */}
          <button className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-white transition hover:bg-white/10">
            <FaBell className="text-lg" />
          </button>

          {/* Profile */}
          <div className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-2">
            <FaUserCircle className="text-3xl text-pink-400" />

            <div className="hidden md:block">
              <h3 className="text-sm font-semibold text-white">
                {user?.fullName || "Guest User"}
              </h3>

              <p className="text-xs text-gray-400">
                {user?.email || "guest@example.com"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;