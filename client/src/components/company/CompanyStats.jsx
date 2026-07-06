import {
  FaStar,
  FaPaperPlane,
  FaCalendarAlt,
  FaCheckCircle,
} from "react-icons/fa";

const stats = [
  {
    title: "Dream Companies",
    value: 6,
    icon: <FaStar />,
    color: "text-yellow-400",
  },
  {
    title: "Applied",
    value: 4,
    icon: <FaPaperPlane />,
    color: "text-cyan-400",
  },
  {
    title: "Interviews",
    value: 2,
    icon: <FaCalendarAlt />,
    color: "text-pink-400",
  },
  {
    title: "Selected",
    value: 1,
    icon: <FaCheckCircle />,
    color: "text-green-400",
  },
];

function CompanyStats() {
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

          <p className="mt-1 text-gray-400">
            {item.title}
          </p>
        </div>
      ))}

    </div>
  );
}

export default CompanyStats;