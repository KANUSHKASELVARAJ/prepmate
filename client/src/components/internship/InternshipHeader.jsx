function InternshipHeader() {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:flex-row md:items-center md:justify-between">

      <div>

        <h1 className="text-3xl font-bold text-white">
          Internship Tracker
        </h1>

        <p className="mt-2 text-gray-400">
          Track internships, projects, certificates and skills.
        </p>

      </div>

      <button className="rounded-xl bg-gradient-to-r from-pink-500 to-violet-500 px-6 py-3 font-semibold text-white hover:scale-105 transition">
        + Add Internship
      </button>

    </div>
  );
}

export default InternshipHeader;