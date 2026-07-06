import { FaSyncAlt } from "react-icons/fa";

const revisions = [
  {
    id: 1,
    title: "Binary Search",
    date: "Today",
  },
  {
    id: 2,
    title: "Sliding Window",
    date: "Tomorrow",
  },
  {
    id: 3,
    title: "Trees",
    date: "After 2 Days",
  },
];

function RevisionCard() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white">
        Revision Queue
      </h2>

      <p className="mt-2 text-gray-400">
        Problems waiting for revision.
      </p>

      <div className="mt-6 space-y-4">

        {revisions.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-xl bg-white/10 p-4"
          >

            <div className="flex items-center gap-3">

              <FaSyncAlt className="text-pink-400" />

              <div>
                <h3 className="font-semibold text-white">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-400">
                  {item.date}
                </p>
              </div>

            </div>

            <button className="rounded-lg bg-pink-500 px-4 py-2 text-white hover:bg-pink-600">
              Revise
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default RevisionCard;