import { FaEnvelope, FaUniversity, FaGraduationCap } from "react-icons/fa";

function ProfileCard() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

      <div className="flex flex-col items-center">

        <img
          src="https://ui-avatars.com/api/?name=Student"
          alt="profile"
          className="w-28 h-28 rounded-full"
        />

        <h2 className="mt-5 text-2xl font-bold text-white">
          Kanushka Selvaraj
        </h2>

        <p className="text-pink-400">
          B.Tech Information Technology
        </p>

      </div>

      <div className="mt-8 space-y-4 text-gray-300">

        <p>
          <FaEnvelope className="inline mr-3" />
          kanushka@email.com
        </p>

        <p>
          <FaUniversity className="inline mr-3" />
          Easwari Engineering College
        </p>

        <p>
          <FaGraduationCap className="inline mr-3" />
          Batch 2027
        </p>

      </div>

    </div>
  );
}

export default ProfileCard;