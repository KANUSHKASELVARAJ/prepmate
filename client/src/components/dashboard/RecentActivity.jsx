import { useEffect, useState } from "react";
import {
  FaCode,
  FaFileAlt,
  FaBuilding,
  FaProjectDiagram,
} from "react-icons/fa";

import { getActivities } from "../../services/activityService";

function RecentActivity() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      const res = await getActivities();
      setActivities(res.data.activities);
    } catch (err) {
      console.error(err);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case "goal":
        return <FaCode className="text-pink-400" />;

      case "resume":
        return <FaFileAlt className="text-cyan-400" />;

      case "company":
        return <FaBuilding className="text-violet-400" />;

      default:
        return <FaProjectDiagram className="text-yellow-400" />;
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white">
        Recent Activity
      </h2>

      <p className="mt-2 text-gray-400">
        Your latest placement preparation updates.
      </p>

      <div className="mt-6 space-y-4">

        {activities.length === 0 ? (
          <p className="text-gray-400">
            No recent activities.
          </p>
        ) : (
          activities.map((activity) => (
            <div
              key={activity._id}
              className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-2xl">
                {getIcon(activity.type)}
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
                {new Date(activity.createdAt).toLocaleDateString()}
              </span>
            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default RecentActivity;