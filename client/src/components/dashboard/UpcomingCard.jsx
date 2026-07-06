import {
  FaCalendarAlt,
  FaBriefcase,
  FaBookOpen,
} from "react-icons/fa";

const upcomingItems = [
  {
    title: "LeetCode Weekly Contest",
    date: "Sunday • 8:00 PM",
    icon: <FaCalendarAlt />,
    color: "text-pink-400",
  },
  {
    title: "Google Internship Preparation",
    date: "Tomorrow",
    icon: <FaBriefcase />,
    color: "text-cyan-400",
  },
  {
    title: "DBMS Revision",
    date: "Today • 7:00 PM",
    icon: <FaBookOpen />,
    color: "text-violet-400",
  },
];

function UpcomingCard() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white">
        Upcoming
      </h2>

      <p className="mt-2 text-gray-400">
        Stay on track with your schedule.
      </p>

      <div className="mt-6 space-y-4">

        {upcomingItems.map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
          >
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-xl ${item.color}`}
            >
              {item.icon}
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-1 text-sm text-gray-400">
                {item.date}
              </p>
            </div>
          </div>
        ))}

      </div>

    </div>
  );
}

export default UpcomingCard;