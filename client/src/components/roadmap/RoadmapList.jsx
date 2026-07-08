import RoadmapCard from "./RoadmapCard";

const roadmap = [
  {
    id: 1,
    title: "Complete Arrays",
    category: "DSA",
    description: "Solve 50 Array problems on LeetCode.",
    deadline: "10 Aug 2026",
    completed: true,
  },
  {
    id: 2,
    title: "Build MERN Project",
    category: "Projects",
    description: "Finish PREPMATE backend and deploy it.",
    deadline: "25 Aug 2026",
    completed: false,
  },
  {
    id: 3,
    title: "Revise DBMS",
    category: "Core Subjects",
    description: "Complete DBMS interview notes.",
    deadline: "30 Aug 2026",
    completed: false,
  },
];

function RoadmapList() {
  return (
    <div className="grid gap-6">

      {roadmap.map((goal) => (
        <RoadmapCard
          key={goal.id}
          goal={goal}
        />
      ))}

    </div>
  );
}

export default RoadmapList;