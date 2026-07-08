import {
  FaCalculator,
  FaCheckCircle,
  FaBook,
  FaChartLine,
} from "react-icons/fa";

const stats = [
  {
    title: "Topics",
    value: 18,
    icon: <FaBook />,
    color: "text-pink-400",
  },
  {
    title: "Completed",
    value: 9,
    icon: <FaCheckCircle />,
    color: "text-green-400",
  },
  {
    title: "Formulas",
    value: 65,
    icon: <FaCalculator />,
    color: "text-cyan-400",
  },
  {
    title: "Progress",
    value: "50%",
    icon: <FaChartLine />,
    color: "text-yellow-400",
  },
];

function AptitudeStats() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      {stats.map((item) => (
        <div
          key={item.title}
          className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
        >
          <div className={`text-3xl ${item.color}`}>
            {item.icon}
          </div>

          <h2 className="mt-4 text-3xl font-bold text-white">
            {item.value}
          </h2>

          <p className="mt-2 text-gray-400">
            {item.title}
          </p>

        </div>
      ))}

    </div>
  );
}

export default AptitudeStats;