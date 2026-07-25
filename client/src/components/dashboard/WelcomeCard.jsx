import { useEffect, useState } from "react";
import { FaFire, FaBullseye, FaRocket } from "react-icons/fa";

import { getDashboard } from "../../services/dashboardService";
import { useAuth } from "../../context/AuthContext";

function WelcomeCard() {
  const { user } = useAuth();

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

  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) greeting = "Good Morning";
  else if (hour < 17) greeting = "Good Afternoon";

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-pink-500/20 via-violet-500/20 to-cyan-500/20 p-8 backdrop-blur-xl">

      <h2 className="text-4xl font-bold text-white">
        {greeting}, {user?.fullName?.split(" ")[0] || "Student"} 👋
      </h2>

      <p className="mt-3 text-lg text-gray-300">
        Welcome back! You're one step closer to your dream placement.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">

        {/* Streak */}

        <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-xl">

          <FaFire className="text-3xl text-orange-400" />

          <h3 className="mt-3 font-semibold text-white">
            Current Streak
          </h3>

          <p className="mt-1 text-3xl font-bold text-white">
            {dashboard?.studyStreak || 1} Days
          </p>

        </div>

        {/* Goal */}

        <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-xl">

          <FaBullseye className="text-3xl text-pink-400" />

          <h3 className="mt-3 font-semibold text-white">
            Today's Goal
          </h3>

          <p className="mt-1 text-white">
            Solve 2 DSA Problems
          </p>

        </div>

        {/* Motivation */}

        <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-xl">

          <FaRocket className="text-3xl text-cyan-400" />

          <h3 className="mt-3 font-semibold text-white">
            Motivation
          </h3>

          <p className="mt-1 text-white">
            {dashboard?.studyStreak > 15
              ? "Amazing consistency! Keep pushing 🚀"
              : "Stay consistent and keep learning 💪"}
          </p>

        </div>

      </div>

    </div>
  );
}

export default WelcomeCard;