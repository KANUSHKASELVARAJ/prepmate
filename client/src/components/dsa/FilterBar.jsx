import { FaSearch, FaPlus } from "react-icons/fa";

function FilterBar() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <div className="grid gap-4 lg:grid-cols-5">

        {/* Search */}

        <div className="relative lg:col-span-2">

          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            placeholder="Search problem..."
            className="w-full rounded-xl border border-white/10 bg-white/10 py-3 pl-11 pr-4 text-white outline-none placeholder:text-gray-400 focus:border-pink-500"
          />

        </div>

        {/* Platform */}

        <select className="rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-white outline-none">
          <option>All Platforms</option>
          <option>LeetCode</option>
          <option>GeeksforGeeks</option>
          <option>Codeforces</option>
          <option>HackerRank</option>
        </select>

        {/* Difficulty */}

        <select className="rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-white outline-none">
          <option>All Difficulties</option>
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>

        {/* Add Button */}

        <button className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-violet-500 py-3 font-semibold text-white transition hover:scale-105">
          <FaPlus />
          Add Problem
        </button>

      </div>

    </div>
  );
}

export default FilterBar;