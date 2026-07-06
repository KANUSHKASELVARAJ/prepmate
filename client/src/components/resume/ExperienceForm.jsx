function ExperienceForm() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <h2 className="text-2xl font-bold text-white">
        Experience
      </h2>

      <div className="mt-6 grid gap-5">

        <input
          type="text"
          placeholder="Company Name"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400"
        />

        <input
          type="text"
          placeholder="Role"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400"
        />

        <input
          type="text"
          placeholder="Duration"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400"
        />

        <textarea
          rows="4"
          placeholder="Describe your work..."
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400"
        />

      </div>
    </div>
  );
}

export default ExperienceForm;