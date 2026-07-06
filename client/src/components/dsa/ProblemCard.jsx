import {
  FaExternalLinkAlt,
  FaEdit,
  FaTrash,
  FaSyncAlt,
} from "react-icons/fa";

function ProblemCard({ problem }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:border-pink-500/30 hover:bg-white/10">

      <div className="flex items-start justify-between">

        <div>

          <h2 className="text-xl font-bold text-white">
            {problem.title}
          </h2>

          <p className="mt-2 text-gray-400">
            {problem.topic}
          </p>

        </div>

        <span
          className={`rounded-full px-3 py-1 text-sm font-semibold ${
            problem.difficulty === "Easy"
              ? "bg-green-500/20 text-green-400"
              : problem.difficulty === "Medium"
              ? "bg-yellow-500/20 text-yellow-400"
              : "bg-red-500/20 text-red-400"
          }`}
        >
          {problem.difficulty}
        </span>

      </div>

      <div className="mt-5 flex flex-wrap gap-3">

        <span className="rounded-full bg-pink-500/20 px-3 py-1 text-sm text-pink-300">
          {problem.platform}
        </span>

        {problem.revision && (
          <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-sm text-cyan-300">
            Revision Needed
          </span>
        )}

      </div>

      <div className="mt-6 flex justify-end gap-3">

        <button className="rounded-xl bg-white/10 p-3 text-cyan-400 hover:bg-white/20">
          <FaExternalLinkAlt />
        </button>

        <button className="rounded-xl bg-white/10 p-3 text-yellow-400 hover:bg-white/20">
          <FaEdit />
        </button>

        <button className="rounded-xl bg-white/10 p-3 text-pink-400 hover:bg-white/20">
          <FaSyncAlt />
        </button>

        <button className="rounded-xl bg-white/10 p-3 text-red-400 hover:bg-white/20">
          <FaTrash />
        </button>

      </div>

    </div>
  );
}

export default ProblemCard;