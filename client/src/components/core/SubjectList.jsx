import SubjectCard from "./SubjectCard";

const subjects = [
  {
    id: 1,
    name: "Database Management System",
    topics: 18,
    progress: 85,
    completed: false,
  },
  {
    id: 2,
    name: "Operating Systems",
    topics: 15,
    progress: 70,
    completed: false,
  },
  {
    id: 3,
    name: "Computer Networks",
    topics: 14,
    progress: 60,
    completed: false,
  },
  {
    id: 4,
    name: "Object Oriented Programming",
    topics: 20,
    progress: 100,
    completed: true,
  },
  {
    id: 5,
    name: "Compiler Design",
    topics: 12,
    progress: 45,
    completed: false,
  },
  {
    id: 6,
    name: "SQL",
    topics: 10,
    progress: 100,
    completed: true,
  },
];

function SubjectList() {
  return (
    <div className="grid gap-6">
      {subjects.map((subject) => (
        <SubjectCard
          key={subject.id}
          subject={subject}
        />
      ))}
    </div>
  );
}

export default SubjectList;