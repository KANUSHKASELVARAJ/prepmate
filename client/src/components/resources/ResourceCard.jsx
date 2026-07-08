import {
  FaStar,
  FaRegStar,
  FaExternalLinkAlt,
  FaEdit,
  FaTrash,
  FaFilePdf,
  FaYoutube,
  FaCertificate,
  FaStickyNote,
} from "react-icons/fa";

function ResourceCard({ resource }) {
  const getIcon = () => {
    switch (resource.category) {
      case "Notes":
        return <FaStickyNote className="text-yellow-400" />;
      case "PDF":
        return <FaFilePdf className="text-red-400" />;
      case "Certification":
        return <FaCertificate className="text-green-400" />;
      case "YouTube":
        return <FaYoutube className="text-red-500" />;
      default:
        return <FaStickyNote className="text-cyan-400" />;
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl hover:border-pink-500/30 transition">

      <div className="flex justify-between items-start">

        <div className="flex items-center gap-4">
          <div className="text-3xl">
            {getIcon()}
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              {resource.title}
            </h2>

            <p className="text-gray-400">
              {resource.category}
            </p>
          </div>
        </div>

        <button className="text-yellow-400 text-2xl">
          {resource.favorite ? <FaStar /> : <FaRegStar />}
        </button>

      </div>

      <p className="mt-5 text-gray-300">
        {resource.description}
      </p>

      <div className="mt-6 flex justify-end gap-3">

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

export default ResourceCard;