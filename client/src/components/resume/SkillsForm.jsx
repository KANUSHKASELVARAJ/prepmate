function SkillsForm() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <h2 className="text-2xl font-bold text-white">
        Skills
      </h2>

      <div className="mt-6 grid gap-5">

        <textarea
          rows="3"
          placeholder="Programming Languages (C, C++, Java, Python...)"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400"
        />

        <textarea
          rows="3"
          placeholder="Frameworks & Libraries (React, Express, Node...)"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400"
        />

        <textarea
          rows="3"
          placeholder="Databases & Tools (MongoDB, Git, Docker...)"
          className="rounded-xl border border-white/10 bg-white/10 p-3 text-white outline-none placeholder:text-gray-400"
        />

      </div>
    </div>
  );
}

export default SkillsForm;