import { FaCode } from "react-icons/fa";

function DSAHeader() {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:flex-row md:items-center md:justify-between">

      <div>
        <h1 className="text-3xl font-bold text-white">
          DSA Tracker
        </h1>

        <p className="mt-2 text-gray-400">
          Track your coding journey, revise problems, and improve consistently.
        </p>
      </div>

      <button className="rounded-xl bg-gradient-to-r from-pink-500 to-violet-500 px-6 py-3 font-semibold text-white transition hover:scale-105">
        + Add Problem
      </button>

    </div>
  );
}

export default DSAHeader;