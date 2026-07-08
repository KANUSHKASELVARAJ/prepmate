import AptitudeCard from "./AptitudeCard";

const topics = [
  {
    id: 1,
    title: "Time and Work",
    category: "Quantitative",
    description: "Practice formulas and previous year questions.",
    progress: 80,
    completed: true,
  },
  {
    id: 2,
    title: "Blood Relations",
    category: "Logical Reasoning",
    description: "Complete concept revision and practice.",
    progress: 50,
    completed: false,
  },
  {
    id: 3,
    title: "Reading Comprehension",
    category: "Verbal Ability",
    description: "Practice passages and vocabulary.",
    progress: 30,
    completed: false,
  },
];

function AptitudeList() {
  return (
    <div className="grid gap-6">

      {topics.map((topic) => (
        <AptitudeCard
          key={topic.id}
          topic={topic}
        />
      ))}

    </div>
  );
}

export default AptitudeList;