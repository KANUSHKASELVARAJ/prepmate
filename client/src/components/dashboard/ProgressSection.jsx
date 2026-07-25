import { useEffect, useState } from "react";
import { getDashboard } from "../../services/dashboardService";

function ProgressSection() {
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await getDashboard();
        setDashboard(res.data.dashboard);
      } catch (error) {
        console.error(error);
      }
    };

    fetchDashboard();
  }, []);

  const progressData = [
    {
      title: "DSA Progress",
      progress: Math.min(
        ((dashboard?.dsaSolved || 0) / 300) * 100,
        100
      ),
      value: `${dashboard?.dsaSolved || 0}/300 Problems`,
      color: "from-pink-500 to-pink-400",
    },
    {
      title: "Resume Score",
      progress: dashboard?.resumeScore || 0,
      value: `${dashboard?.resumeScore || 0}%`,
      color: "from-violet-500 to-purple-400",
    },
    {
      title: "Projects",
      progress: Math.min(
        ((dashboard?.projects || 0) / 10) * 100,
        100
      ),
      value: `${dashboard?.projects || 0}/10 Projects`,
      color: "from-cyan-500 to-blue-400",
    },
    {
      title: "Companies Applied",
      progress: Math.min(
        ((dashboard?.companiesApplied || 0) / 30) * 100,
        100
      ),
      value: `${dashboard?.companiesApplied || 0}/30 Companies`,
      color: "from-yellow-500 to-orange-400",
    },
    {
      title: "Study Streak",
      progress: Math.min(
        ((dashboard?.studyStreak || 0) / 30) * 100,
        100
      ),
      value: `${dashboard?.studyStreak || 0} Days`,
      color: "from-green-500 to-emerald-400",
    },
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white">
        Progress Overview
      </h2>

      <p className="mt-2 text-gray-400">
        Track your overall placement preparation.
      </p>

      <div className="mt-8 space-y-6">
        {progressData.map((item) => (
          <div key={item.title}>
            <div className="mb-2 flex justify-between">
              <div>
                <h3 className="font-semibold text-white">
                  {item.title}
                </h3>

                <p className="text-xs text-gray-400">
                  {item.value}
                </p>
              </div>

              <span className="font-semibold text-gray-300">
                {Math.round(item.progress)}%
              </span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-700`}
                style={{
                  width: `${item.progress}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default ProgressSection;