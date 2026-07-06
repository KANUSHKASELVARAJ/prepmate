import {
  FaStar,
  FaRegStar,
  FaCalendarAlt,
  FaExternalLinkAlt,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

function CompanyCard({ company }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:border-pink-500/30 hover:bg-white/10">

      <div className="flex items-start justify-between">

        <div>

          <h2 className="text-2xl font-bold text-white">
            {company.name}
          </h2>

          <p className="mt-2 text-gray-400">
            {company.role}
          </p>

        </div>

        <button className="text-2xl text-yellow-400">
          {company.dream ? <FaStar /> : <FaRegStar />}
        </button>

      </div>

      <div className="mt-6 grid gap-3 text-gray-300">

        <p>
          <span className="font-semibold text-white">
            Status :
          </span>{" "}
          {company.status}
        </p>

        <p>
          <span className="font-semibold text-white">
            OA Date :
          </span>{" "}
          {company.oa}
        </p>

        <p>
          <span className="font-semibold text-white">
            Technical :
          </span>{" "}
          {company.technical}
        </p>

        <p>
          <span className="font-semibold text-white">
            HR :
          </span>{" "}
          {company.hr}
        </p>

      </div>

      <div className="mt-6 rounded-xl bg-white/10 p-4">

        <p className="text-sm text-gray-400">
          Notes
        </p>

        <p className="mt-2 text-white">
          {company.notes}
        </p>

      </div>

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

export default CompanyCard;