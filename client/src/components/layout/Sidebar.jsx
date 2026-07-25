import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUser,
  FaCode,
  FaFileAlt,
  FaBuilding,
  FaProjectDiagram,
  FaMapMarkedAlt,
  FaBook,
  FaCalculator,
  FaDatabase,
  FaBriefcase,
  FaTrophy,
  FaSignOutAlt,
} from "react-icons/fa";

import { useAuth } from "../../context/AuthContext";
import { logoutUser } from "../../services/authService";
import toast from "react-hot-toast";

const menuItems = [
  {
    title: "Overview",
    items: [
      { name: "Dashboard", icon: <FaHome />, path: "/dashboard" },
      { name: "Profile", icon: <FaUser />, path: "/profile" },
    ],
  },
  {
    title: "Preparation",
    items: [
      { name: "DSA Tracker", icon: <FaCode />, path: "/dsa" },
      { name: "Aptitude", icon: <FaCalculator />, path: "/aptitude" },
      { name: "Core Subjects", icon: <FaDatabase />, path: "/core" },
      { name: "Resources", icon: <FaBook />, path: "/resources" },
      { name: "Roadmap", icon: <FaMapMarkedAlt />, path: "/roadmap" },
    ],
  },
  {
    title: "Career",
    items: [
      { name: "Resume Builder", icon: <FaFileAlt />, path: "/resume" },
      { name: "Companies", icon: <FaBuilding />, path: "/company" },
      { name: "Projects", icon: <FaProjectDiagram />, path: "/projects" },
      { name: "Internships", icon: <FaBriefcase />, path: "/internship" },
    ],
  },
  {
    title: "Competitive",
    items: [
      { name: "Contests", icon: <FaTrophy />, path: "/contest" },
    ],
  },
];

function Sidebar() {
  const navigate = useNavigate();
  const { user, setUser } = useAuth();

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.log(error);
    }

    localStorage.removeItem("token");
    setUser(null);

    toast.success("Logged out successfully");

    navigate("/auth");
  };

  return (
    <aside className="sticky top-0 flex h-screen w-72 flex-col border-r border-white/10 bg-[#0B1120] px-5 py-6">

      {/* Logo */}
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-pink-500 to-violet-600 text-2xl font-bold text-white shadow-lg">
          P
        </div>

        <div>
          <h1 className="text-2xl font-bold text-white">
            PREPMATE
          </h1>

          <p className="text-sm text-gray-400">
            AI Placement Platform
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="mt-10 flex-1 overflow-y-auto">
        {menuItems.map((section) => (
          <div key={section.title} className="mb-8">

            <h3 className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
              {section.title}
            </h3>

            <div className="space-y-2">
              {section.items.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-lg"
                        : "text-gray-300 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >
                  <span className="text-lg">{item.icon}</span>

                  <span className="font-medium">
                    {item.name}
                  </span>
                </NavLink>
              ))}
            </div>

          </div>
        ))}
      </div>

      {/* Bottom Profile */}
      <div className="mt-4 border-t border-white/10 pt-5">

        <div className="mb-4 flex items-center gap-4 rounded-2xl bg-white/5 p-4">

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-violet-600 text-lg font-bold text-white">
            {user?.fullName?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <div>

            <h3 className="font-semibold text-white">
              {user?.fullName || "Guest User"}
            </h3>

            <p className="text-sm text-gray-400">
              {user?.email || "Not Logged In"}
            </p>

          </div>

        </div>

        <button
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-red-400 transition hover:bg-red-500 hover:text-white"
        >
          <FaSignOutAlt />

          Logout
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;