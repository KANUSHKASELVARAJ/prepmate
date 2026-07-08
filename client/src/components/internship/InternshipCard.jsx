import {
  FaBuilding,
  FaCalendarAlt,
  FaLaptopCode,
  FaCertificate,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

function InternshipCard({ internship }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <div className="flex justify-between">

        <div>

          <h2 className="text-2xl font-bold text-white">
            {internship.company}
          </h2>

          <p className="text-gray-400 mt-2">
            {internship.role}
          </p>

        </div>

        <span className="rounded-full bg-green-500/20 px-4 py-2 text-green-400">
          {internship.status}
        </span>

      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-6 text-gray-300">

        <p>
          <FaBuilding className="inline mr-2"/>
          {internship.mode}
        </p>

        <p>
          <FaCalendarAlt className="inline mr-2"/>
          {internship.duration}
        </p>

        <p>
          <FaLaptopCode className="inline mr-2"/>
          {internship.project}
        </p>

        <p>
          <FaCertificate className="inline mr-2"/>
          {internship.certificate}
        </p>

      </div>

      <div className="mt-6 rounded-xl bg-white/10 p-4">

        <h3 className="font-semibold text-white">
          Skills Learned
        </h3>

        <p className="mt-2 text-gray-300">
          {internship.skills}
        </p>

      </div>

      <div className="mt-6 flex justify-end gap-3">

        <button className="rounded-xl bg-yellow-500/20 p-3 text-yellow-400">
          <FaEdit/>
        </button>

        <button className="rounded-xl bg-red-500/20 p-3 text-red-400">
          <FaTrash/>
        </button>

      </div>

    </div>
  );
}

export default InternshipCard;