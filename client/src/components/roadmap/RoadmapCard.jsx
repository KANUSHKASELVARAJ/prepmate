import {
  FaCalendarAlt,
  FaCheckCircle,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

function RoadmapCard({ goal }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:border-pink-500/30 hover:bg-white/10">

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-bold text-white">
            {goal.title}
          </h2>

          <p className="mt-2 text-gray-400">
            {goal.category}
          </p>
        </div>

        <span
          className={`rounded-full px-4 py-2 text-sm font-semibold ${
            goal.completed
              ? "bg-green-500/20 text-green-400"
              : "bg-yellow-500/20 text-yellow-400"
          }`}
        >
          {goal.completed ? "Completed" : "Pending"}
        </span>

      </div>

      <p className="mt-5 text-gray-300">
        {goal.description}
      </p>

      <div className="mt-6 flex items-center justify-between">

        <div className="flex items-center gap-2 text-gray-400">
          <FaCalendarAlt />
          {goal.deadline}
        </div>

        <div className="flex gap-3">

          <button className="rounded-xl bg-green-500/20 p-3 text-green-400">
            <FaCheckCircle />
          </button>

          <button className="rounded-xl bg-yellow-500/20 p-3 text-yellow-400">
            <FaEdit />
          </button>

          <button className="rounded-xl bg-red-500/20 p-3 text-red-400">
            <FaTrash />
          </button>

        </div>

      </div>

    </div>
  );
}

export default RoadmapCard;