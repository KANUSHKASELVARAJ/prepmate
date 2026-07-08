function ProfileHeader() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <div>
        <h1 className="text-3xl font-bold text-white">
          My Profile
        </h1>

        <p className="mt-2 text-gray-400">
          Manage your personal information and placement progress.
        </p>
      </div>

      <button className="rounded-xl bg-gradient-to-r from-pink-500 to-violet-500 px-6 py-3 text-white font-semibold hover:scale-105 transition">
        Edit Profile
      </button>

    </div>
  );
}

export default ProfileHeader;