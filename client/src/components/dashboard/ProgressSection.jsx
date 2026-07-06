const progressData = [
  {
    title: "DSA Progress",
    progress: 68,
    color: "from-pink-500 to-pink-400",
  },
  {
    title: "Roadmap Progress",
    progress: 45,
    color: "from-violet-500 to-purple-400",
  },
  {
    title: "Learning Progress",
    progress: 72,
    color: "from-cyan-500 to-blue-400",
  },
];

function ProgressSection() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white">
        Progress Overview
      </h2>

      <p className="mt-2 text-gray-400">
        Monitor your placement preparation.
      </p>

      <div className="mt-8 space-y-6">

        {progressData.map((item) => (
          <div key={item.title}>

            <div className="mb-2 flex justify-between">

              <span className="text-white font-medium">
                {item.title}
              </span>

              <span className="text-gray-300">
                {item.progress}%
              </span>

            </div>

            <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">

              <div
                className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                style={{ width: `${item.progress}%` }}
              ></div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default ProgressSection;