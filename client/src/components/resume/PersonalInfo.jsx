function PersonalInfo() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white">
        Personal Information
      </h2>

      <div className="mt-6 grid gap-5 md:grid-cols-2">

        <input
          type="text"
          placeholder="Full Name"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400"
        />

        <input
          type="email"
          placeholder="Email Address"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400"
        />

        <input
          type="text"
          placeholder="Phone Number"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400"
        />

        <input
          type="text"
          placeholder="Location"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400"
        />

        <input
          type="text"
          placeholder="LinkedIn Profile"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400 md:col-span-2"
        />

        <input
          type="text"
          placeholder="GitHub Profile"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400 md:col-span-2"
        />

        <input
          type="text"
          placeholder="Portfolio Website"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400 md:col-span-2"
        />

      </div>

    </div>
  );
}

export default PersonalInfo;