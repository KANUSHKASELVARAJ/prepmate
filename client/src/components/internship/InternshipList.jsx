import InternshipCard from "./InternshipCard";

const internships = [
  {
    id: 1,
    company: "Microsoft",
    role: "Software Engineering Intern",
    mode: "Remote",
    duration: "May 2026 - July 2026",
    project: "Employee Management System",
    certificate: "Available",
    skills: "React, Node.js, Express, MongoDB",
    status: "Completed",
  },
  {
    id: 2,
    company: "Infosys",
    role: "Java Full Stack Intern",
    mode: "Virtual",
    duration: "Jan 2026 - Feb 2026",
    project: "Online Banking System",
    certificate: "Available",
    skills: "Java, Spring Boot, MySQL",
    status: "Completed",
  },
  {
    id: 3,
    company: "Cisco",
    role: "Networking Intern",
    mode: "Online",
    duration: "Current",
    project: "Network Automation",
    certificate: "Pending",
    skills: "Cisco Packet Tracer, Networking",
    status: "Ongoing",
  },
];

function InternshipList() {
  return (
    <div className="grid gap-6">
      {internships.map((internship) => (
        <InternshipCard
          key={internship.id}
          internship={internship}
        />
      ))}
    </div>
  );
}

export default InternshipList;