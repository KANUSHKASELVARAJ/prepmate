import {
  FaGithub,
  FaExternalLinkAlt,
  FaEdit,
  FaTrash,
  FaStar,
  FaRegStar,
} from "react-icons/fa";

function ProjectCard({ project }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:border-pink-500/30 hover:bg-white/10">

      <div className="flex items-start justify-between">

        <div>
          <h2 className="text-2xl font-bold text-white">
            {project.name}
          </h2>

          <p className="mt-2 text-gray-400">
            {project.category}
          </p>
        </div>

        <button className="text-2xl text-yellow-400">
          {project.featured ? <FaStar /> : <FaRegStar />}
        </button>

      </div>

      <div className="mt-6 space-y-3">

        <p className="text-gray-300">
          <span className="font-semibold text-white">
            Status :
          </span>{" "}
          {project.status}
        </p>

        <p className="text-gray-300">
          <span className="font-semibold text-white">
            Tech Stack :
          </span>{" "}
          {project.tech}
        </p>

        <p className="text-gray-300">
          <span className="font-semibold text-white">
            Start :
          </span>{" "}
          {project.start}
        </p>

        <p className="text-gray-300">
          <span className="font-semibold text-white">
            End :
          </span>{" "}
          {project.end}
        </p>

      </div>

      <div className="mt-6">

        <div className="mb-2 flex justify-between text-sm text-gray-300">
          <span>Progress</span>
          <span>{project.progress}%</span>
        </div>

        <div className="h-3 rounded-full bg-white/10">

          <div
            className="h-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-500"
            style={{ width: `${project.progress}%` }}
          ></div>

        </div>

      </div>

      <div className="mt-6 rounded-xl bg-white/10 p-4">

        <p className="text-sm text-gray-400">
          Description
        </p>

        <p className="mt-2 text-white">
          {project.description}
        </p>

      </div>

      <div className="mt-6 flex justify-end gap-3">

        <button className="rounded-xl bg-white/10 p-3 text-white">
          <FaGithub />
        </button>

        <button className="rounded-xl bg-cyan-500/20 p-3 text-cyan-400">
          <FaExternalLinkAlt />
        </button>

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

export default ProjectCard;