import ProjectCard from "./ProjectCard";

const projects = [
  {
    id: 1,
    name: "PREPMATE",
    category: "MERN Stack",
    status: "Frontend Completed",
    tech: "React, Node, Express, MongoDB",
    start: "June 2026",
    end: "August 2026",
    progress: 70,
    featured: true,
    description: "AI-powered placement preparation platform.",
  },
  {
    id: 2,
    name: "Smart Campus Chatbot",
    category: "AI / ML",
    status: "Completed",
    tech: "Python, Flask, Machine Learning",
    start: "January 2026",
    end: "March 2026",
    progress: 100,
    featured: false,
    description: "Chatbot for students using AI and ML.",
  },
];

function ProjectList() {
  return (
    <div className="grid gap-6">

      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
        />
      ))}

    </div>
  );
}

export default ProjectList;