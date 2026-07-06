import ProblemCard from "./ProblemCard";

const problems = [
  {
    id: 1,
    title: "Two Sum",
    platform: "LeetCode",
    topic: "Arrays",
    difficulty: "Easy",
    revision: true,
  },
  {
    id: 2,
    title: "Merge Intervals",
    platform: "LeetCode",
    topic: "Intervals",
    difficulty: "Medium",
    revision: false,
  },
];

function ProblemList() {
  return (
    <div className="grid gap-6">

      {problems.length > 0 ? (
        problems.map((problem) => (
          <ProblemCard
            key={problem.id}
            problem={problem}
          />
        ))
      ) : (
        <div className="rounded-2xl border border-dashed border-white/10 p-10 text-center text-gray-400">
          No problems added yet.
        </div>
      )}

    </div>
  );
}

export default ProblemList;