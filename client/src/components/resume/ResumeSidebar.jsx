import {
  FaUser,
  FaGraduationCap,
  FaTools,
  FaFolderOpen,
  FaBriefcase,
  FaCertificate,
  FaTrophy,
} from "react-icons/fa";

const sections = [
  { name: "Personal Info", icon: <FaUser /> },
  { name: "Education", icon: <FaGraduationCap /> },
  { name: "Skills", icon: <FaTools /> },
  { name: "Projects", icon: <FaFolderOpen /> },
  { name: "Experience", icon: <FaBriefcase /> },
  { name: "Certifications", icon: <FaCertificate /> },
  { name: "Achievements", icon: <FaTrophy /> },
];

function ResumeSidebar() {
  return (
    <div className="sticky top-8 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="mb-6 text-xl font-bold text-white">
        Resume Sections
      </h2>

      <div className="space-y-3">

        {sections.map((section) => (
          <button
            key={section.name}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-gray-300 transition hover:bg-white/10 hover:text-white"
          >
            <span className="text-pink-400">
              {section.icon}
            </span>

            {section.name}
          </button>
        ))}

      </div>

      <div className="mt-8 rounded-xl bg-white/10 p-4">

        <p className="text-sm text-gray-400">
          Resume Completion
        </p>

        <h3 className="mt-2 text-3xl font-bold text-white">
          0%
        </h3>

      </div>

    </div>
  );
}

export default ResumeSidebar;