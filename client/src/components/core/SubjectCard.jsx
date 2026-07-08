import {
  FaCheckCircle,
  FaClock,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

function SubjectCard({ subject }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <div className="flex justify-between items-center">

        <div>
          <h2 className="text-2xl font-bold text-white">
            {subject.name}
          </h2>

          <p className="mt-2 text-gray-400">
            {subject.topics} Topics
          </p>

        </div>

        <span
          className={`rounded-full px-4 py-2 text-sm font-semibold ${
            subject.completed
              ? "bg-green-500/20 text-green-400"
              : "bg-yellow-500/20 text-yellow-400"
          }`}
        >
          {subject.completed ? "Completed" : "In Progress"}
        </span>

      </div>

      <div className="mt-6">

        <div className="flex justify-between mb-2 text-sm text-gray-300">

          <span>Progress</span>

          <span>{subject.progress}%</span>

        </div>

        <div className="h-3 rounded-full bg-white/10">

          <div
            className="h-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-500"
            style={{ width: `${subject.progress}%` }}
          ></div>

        </div>

      </div>

      <div className="mt-6 flex justify-end gap-3">

        <button className="rounded-xl bg-yellow-500/20 p-3 text-yellow-400">
          <FaEdit />
        </button>

        <button className="rounded-xl bg-red-500/20 p-3 text-red-400">
          <FaTrash />
        </button>

      </div>

    </div>
  );
}

export default SubjectCard;