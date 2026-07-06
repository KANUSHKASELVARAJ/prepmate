import {
  FaCode,
  FaCheckCircle,
  FaFire,
  FaChartLine,
} from "react-icons/fa";

const stats = [
  {
    title: "Problems Solved",
    value: "0",
    icon: <FaCode />,
    color: "text-pink-400",
  },
  {
    title: "Easy / Medium / Hard",
    value: "0 / 0 / 0",
    icon: <FaCheckCircle />,
    color: "text-green-400",
  },
  {
    title: "Current Streak",
    value: "0 Days",
    icon: <FaFire />,
    color: "text-orange-400",
  },
  {
    title: "Revision Pending",
    value: "0",
    icon: <FaChartLine />,
    color: "text-cyan-400",
  },
];

function DSAStats() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:border-pink-500/30 hover:bg-white/10"
        >
          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-gray-400">
                {stat.title}
              </p>

              <h2 className="mt-3 text-3xl font-bold text-white">
                {stat.value}
              </h2>
            </div>

            <div
              className={`rounded-2xl bg-white/10 p-4 text-3xl ${stat.color}`}
            >
              {stat.icon}
            </div>

          </div>
        </div>
      ))}
    </div>
  );
}

export default DSAStats;