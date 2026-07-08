function ContestCard({ contest }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">

      <div className="flex justify-between">

        <div>

          <h2 className="text-2xl font-bold text-white">
            {contest.name}
          </h2>

          <p className="mt-2 text-gray-400">
            {contest.platform}
          </p>

        </div>

        <span
          className={`rounded-full px-4 py-2 ${
            contest.status === "Completed"
              ? "bg-green-500/20 text-green-400"
              : "bg-yellow-500/20 text-yellow-400"
          }`}
        >
          {contest.status}
        </span>

      </div>

      <div className="mt-6 grid md:grid-cols-4 gap-4">

        <div>
          <p className="text-gray-400">Date</p>
          <h3 className="text-white">{contest.date}</h3>
        </div>

        <div>
          <p className="text-gray-400">Rank</p>
          <h3 className="text-white">{contest.rank}</h3>
        </div>

        <div>
          <p className="text-gray-400">Solved</p>
          <h3 className="text-white">{contest.solved}</h3>
        </div>

        <div>
          <p className="text-gray-400">Rating</p>
          <h3 className="text-pink-400">{contest.rating}</h3>
        </div>

      </div>

    </div>
  );
}

export default ContestCard;