import { useEffect, useState } from "react";
import {
  FaEnvelope,
  FaUniversity,
  FaGraduationCap,
} from "react-icons/fa";

import { getProfile } from "../../services/profileService";

function ProfileCard() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await getProfile();
      setProfile(res.data.profile);
    } catch (error) {
      console.log(error);
    }
  };

  if (!profile) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

      <div className="flex flex-col items-center">

        <img
          src={profile.avatar}
          alt="profile"
          className="h-28 w-28 rounded-full"
        />

        <h2 className="mt-5 text-2xl font-bold text-white">
          {profile.name}
        </h2>

        <p className="text-pink-400">
          {profile.degree}
        </p>

      </div>

      <div className="mt-8 space-y-4 text-gray-300">

        <p>
          <FaEnvelope className="mr-3 inline" />
          {profile.email}
        </p>

        <p>
          <FaUniversity className="mr-3 inline" />
          {profile.college}
        </p>

        <p>
          <FaGraduationCap className="mr-3 inline" />
          Batch {profile.batch}
        </p>

      </div>

    </div>
  );
}

export default ProfileCard;