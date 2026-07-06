import {
  FaCode,
  FaFileAlt,
  FaBuilding,
  FaProjectDiagram,
} from "react-icons/fa";

const activities = [
  {
    icon: <FaCode />,
    title: "Solved 'Two Sum'",
    subtitle: "LeetCode • Easy",
    time: "2 hours ago",
    color: "text-pink-400",
  },
  {
    icon: <FaFileAlt />,
    title: "Updated Resume",
    subtitle: "Added MERN Stack Project",
    time: "Yesterday",
    color: "text-cyan-400",
  },
  {
    icon: <FaBuilding />,
    title: "Added Google",
    subtitle: "Dream Company",
    time: "2 days ago",
    color: "text-violet-400",
  },
  {
    icon: <FaProjectDiagram />,
    title: "Completed PREPMATE Frontend",
    subtitle: "Portfolio Project",
    time: "Today",
    color: "text-yellow-400",
  },
];

function RecentActivity() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white">
        Recent Activity
      </h2>

      <p className="mt-2 text-gray-400">
        Your latest placement preparation updates.
      </p>

      <div className="mt-6 space-y-5">

        {activities.map((activity, index) => (
          <div
            key={index}
            className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
          >

            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-2xl ${activity.color}`}
            >
              {activity.icon}
            </div>

            <div className="flex-1">

              <h3 className="font-semibold text-white">
                {activity.title}
              </h3>

              <p className="text-sm text-gray-400">
                {activity.subtitle}
              </p>

            </div>

            <span className="text-xs text-gray-500">
              {activity.time}
            </span>

          </div>
        ))}

      </div>

    </div>
  );
}

export default RecentActivity;