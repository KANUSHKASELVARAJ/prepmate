import {
  FaTachometerAlt,
  FaCode,
  FaFileAlt,
  FaBuilding,
  FaProjectDiagram,
  FaRoute,
  FaBook,
  FaTrophy,
  FaCalculator,
  FaBriefcase,
  FaLaptopCode,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";

const menuItems = [
  { icon: <FaTachometerAlt />, name: "Dashboard" },
  { icon: <FaCode />, name: "DSA Tracker" },
  { icon: <FaFileAlt />, name: "Resume Builder" },
  { icon: <FaBuilding />, name: "Company Tracker" },
  { icon: <FaProjectDiagram />, name: "Projects" },
  { icon: <FaRoute />, name: "Roadmap" },
  { icon: <FaBook />, name: "Learning Resources" },
  { icon: <FaTrophy />, name: "Contests" },
  { icon: <FaCalculator />, name: "Aptitude" },
  { icon: <FaBriefcase />, name: "Internships" },
  { icon: <FaLaptopCode />, name: "Core Subjects" },
  { icon: <FaUser />, name: "Profile" },
];

function Sidebar() {
  return (
    <aside className="w-72 min-h-screen bg-[#0B1120] border-r border-white/10 flex flex-col">

      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <h1 className="text-3xl font-bold text-white">
          PREP
          <span className="bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">
            MATE
          </span>
        </h1>

        <p className="text-sm text-gray-400 mt-1">
          Placement Companion
        </p>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 py-6">

        {menuItems.map((item) => (
          <button
            key={item.name}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl mb-2 transition-all
            ${
              item.name === "Dashboard"
                ? "bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-lg"
                : "text-gray-400 hover:bg-white/10 hover:text-white"
            }`}
          >
            <span className="text-lg">{item.icon}</span>

            <span>{item.name}</span>
          </button>
        ))}

      </nav>

      {/* Logout */}
      <div className="p-5 border-t border-white/10">
        <button className="flex items-center gap-3 text-red-400 hover:text-red-300 transition">
          <FaSignOutAlt />
          Logout
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;