import { useEffect, useState } from "react";

import {
  FaCode,
  FaFileAlt,
  FaBriefcase,
  FaTrophy,
} from "react-icons/fa";

import { getProfile } from "../../services/profileService";

function ProfileStats() {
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
      <div className="text-center text-white">
        Loading...
      </div>
    );
  }

  const stats = [
    {
      title: "DSA Problems",
      value: profile.dsaProblems,
      icon: <FaCode />,
    },
    {
      title: "Projects",
      value: profile.projects,
      icon: <FaFileAlt />,
    },
    {
      title: "Internships",
      value: profile.internships,
      icon: <FaBriefcase />,
    },
    {
      title: "Contests",
      value: profile.contests,
      icon: <FaTrophy />,
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      {stats.map((item) => (
        <div
          key={item.title}
          className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-xl"
        >
          <div className="flex justify-center text-3xl text-pink-400">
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