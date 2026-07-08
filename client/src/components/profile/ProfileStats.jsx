import {
  FaCode,
  FaFileAlt,
  FaBriefcase,
  FaTrophy,
} from "react-icons/fa";

const stats = [
  {
    title: "DSA Problems",
    value: 280,
    icon: <FaCode />,
  },
  {
    title: "Projects",
    value: 6,
    icon: <FaFileAlt />,
  },
  {
    title: "Internships",
    value: 2,
    icon: <FaBriefcase />,
  },
  {
    title: "Contests",
    value: 18,
    icon: <FaTrophy />,
  },
];

function ProfileStats() {
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

      {stats.map((item) => (
        <div
          key={item.title}
          className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center"
        >

          <div className="text-3xl text-pink-400 flex justify-center">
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

export default ProfileStats;