import { FaFileAlt } from "react-icons/fa";

function ResumeHeader() {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:flex-row md:items-center md:justify-between">

      <div>
        <h1 className="text-3xl font-bold text-white">
          Resume Builder
        </h1>

        <p className="mt-2 text-gray-400">
          Create and manage your professional ATS-friendly resume.
        </p>
      </div>

      <button className="rounded-xl bg-gradient-to-r from-pink-500 to-violet-500 px-6 py-3 font-semibold text-white transition hover:scale-105">
        Save Resume
      </button>

    </div>
  );
}

export default ResumeHeader;