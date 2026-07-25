import {
  FaStar,
  FaPaperPlane,
  FaCalendarAlt,
  FaCheckCircle,
} from "react-icons/fa";

function CompanyStats({ companies = [] }) {
  const stats = [
    {
      title: "Dream Companies",
      value: companies.filter((c) => c.dreamCompany).length,
      icon: <FaStar />,
      color: "text-yellow-400",
    },
    {
      title: "Applied",
      value: companies.filter((c) =>
        ["Applied", "OA", "Interview", "HR", "Offer"].includes(c.status)
      ).length,
      icon: <FaPaperPlane />,
      color: "text-cyan-400",
    },
    {
      title: "Interviews",
      value: companies.filter((c) =>
        ["Interview", "HR"].includes(c.status)
      ).length,
      icon: <FaCalendarAlt />,
      color: "text-pink-400",
    },
    {
      title: "Selected",
      value: companies.filter((c) => c.status === "Offer").length,
      icon: <FaCheckCircle />,
      color: "text-green-400",
    },
  ];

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