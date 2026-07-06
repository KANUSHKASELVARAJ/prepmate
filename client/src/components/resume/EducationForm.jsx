function EducationForm() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <h2 className="text-2xl font-bold text-white">
        Education
      </h2>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <input
          type="text"
          placeholder="College Name"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400"
        />

        <input
          type="text"
          placeholder="Degree"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400"
        />

        <input
          type="text"
          placeholder="Branch"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400"
        />

        <input
          type="text"
          placeholder="CGPA"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400"
        />

        <input
          type="text"
          placeholder="Start Year"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400"
        />

        <input
          type="text"
          placeholder="End Year"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400"
        />
      </div>
    </div>
  );
}

export default EducationForm;