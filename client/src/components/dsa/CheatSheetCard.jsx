import { FaStickyNote } from "react-icons/fa";

const notes = [
  "Sliding Window",
  "Kadane's Algorithm",
  "Binary Search",
  "Prefix Sum",
];

function CheatSheetCard() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <div className="flex items-center gap-3">

        <FaStickyNote className="text-2xl text-yellow-400" />

        <h2 className="text-2xl font-bold text-white">
          Cheat Sheet
        </h2>

      </div>

      <p className="mt-2 text-gray-400">
        Important concepts to revise.
      </p>

      <div className="mt-6 space-y-3">

        {notes.map((note, index) => (
          <div
            key={index}
            className="rounded-xl bg-white/10 p-4 text-white"
          >
            {note}
          </div>
        ))}

      </div>

    </div>
  );
}

export default CheatSheetCard;