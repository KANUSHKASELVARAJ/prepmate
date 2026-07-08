function RoadmapTimeline() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white">
        Placement Timeline
      </h2>

      <div className="mt-6 space-y-6">

        <div className="border-l-4 border-pink-500 pl-4">
          <h3 className="font-semibold text-white">
            Learn DSA
          </h3>
          <p className="text-gray-400">
            Complete Arrays and Strings.
          </p>
        </div>

        <div className="border-l-4 border-cyan-500 pl-4">
          <h3 className="font-semibold text-white">
            Build Projects
          </h3>
          <p className="text-gray-400">
            Complete MERN Stack Projects.
          </p>
        </div>

        <div className="border-l-4 border-green-500 pl-4">
          <h3 className="font-semibold text-white">
            Placement Preparation
          </h3>
          <p className="text-gray-400">
            Resume + Mock Interviews.
          </p>
        </div>

      </div>

    </div>
  );
}

export default RoadmapTimeline;