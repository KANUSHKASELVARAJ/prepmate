import { FaFire, FaBullseye, FaRocket } from "react-icons/fa";

function WelcomeCard() {
  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-pink-500/20 via-violet-500/20 to-cyan-500/20 p-8 backdrop-blur-xl">

      <h2 className="text-4xl font-bold text-white">
        Welcome Back 👋
      </h2>

      <p className="mt-3 text-gray-300 text-lg">
        Keep working towards your dream placement.
        Every small step counts.
      </p>

      <div className="mt-8 grid grid-cols-3 gap-5">

        <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-xl">
          <FaFire className="text-3xl text-orange-400" />

          <h3 className="mt-3 text-white font-semibold">
            Current Streak
          </h3>

          <p className="mt-1 text-3xl font-bold text-white">
            7 Days
          </p>
        </div>

        <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-xl">
          <FaBullseye className="text-3xl text-pink-400" />

          <h3 className="mt-3 text-white font-semibold">
            Today's Goal
          </h3>

          <p className="mt-1 text-white">
            Solve 2 DSA Problems
          </p>
        </div>

        <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-xl">
          <FaRocket className="text-3xl text-cyan-400" />

          <h3 className="mt-3 text-white font-semibold">
            Motivation
          </h3>

          <p className="mt-1 text-white">
            Stay consistent and keep learning.
          </p>
        </div>

      </div>

    </div>
  );
}

export default WelcomeCard;