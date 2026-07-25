import { useEffect, useState } from "react";
import {
  FaCode,
  FaFileAlt,
  FaBuilding,
  FaProjectDiagram,
} from "react-icons/fa";

import { getDashboard } from "../../services/dashboardService";

function QuickStats() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await getDashboard();
        setDashboard(res.data.dashboard);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const stats = [
    {
      title: "DSA Problems",
      value: dashboard?.dsaSolved ?? 0,
      subtitle: "Solved",
      icon: <FaCode />,
      color: "text-pink-400",
    },
    {
      title: "Resume",
      value: `${dashboard?.resumeScore ?? 0}%`,
      subtitle: "Completed",
      icon: <FaFileAlt />,
      color: "text-cyan-400",
    },
    {
      title: "Companies",
      value: dashboard?.companiesApplied ?? 0,
      subtitle: "Preparing",
      icon: <FaBuilding />,
      color: "text-violet-400",
    },
    {
      title: "Projects",
      value: dashboard?.projects ?? 0,
      subtitle: "Built",
      icon: <FaProjectDiagram />,
      color: "text-yellow-400",
    },
  ];

  if (loading) {
    return (
      <div className="text-center text-white py-10">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <div
          key={item.title}
          className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-pink-500/40 hover:bg-white/10"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">
                {item.title}
              </p>

              <h2 className="mt-2 text-4xl font-bold text-white">
                {item.value}
              </h2>

              <p className="mt-2 text-sm text-gray-300">
                {item.subtitle}
              </p>
            </div>

            <div
              className={`rounded-2xl bg-white/10 p-4 text-3xl ${item.color}`}
            >
              {item.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default QuickStats;