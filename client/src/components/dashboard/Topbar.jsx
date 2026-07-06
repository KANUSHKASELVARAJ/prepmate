import { FaBell, FaSearch } from "react-icons/fa";

function Topbar() {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">

      {/* Search */}

      <div className="flex w-[420px] items-center gap-3 rounded-xl bg-white/10 px-4 py-3">

        <FaSearch className="text-gray-400" />

        <input
          type="text"
          placeholder="Search..."
          className="w-full bg-transparent text-white placeholder:text-gray-400 outline-none"
        />

      </div>

      {/* Right Side */}

      <div className="flex items-center gap-5">

        <button className="relative rounded-xl bg-white/10 p-3 transition hover:bg-white/20">

          <FaBell className="text-white" />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-pink-500"></span>

        </button>

        <div className="flex items-center gap-3">

          <img
            src="https://ui-avatars.com/api/?name=K"
            alt="profile"
            className="h-11 w-11 rounded-full"
          />

          <div>

            <p className="font-semibold text-white">
              Kanushka
            </p>

            <p className="text-sm text-gray-400">
              Student
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Topbar;