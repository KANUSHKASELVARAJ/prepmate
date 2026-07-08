import ResourceCard from "./ResourceCard";

const resources = [
  {
    id: 1,
    title: "DBMS Notes",
    category: "Notes",
    description: "Complete DBMS interview preparation notes.",
    favorite: true,
  },
  {
    id: 2,
    title: "NPTEL Java Certificate",
    category: "Certification",
    description: "Oracle Java SE 17 Certificate.",
    favorite: false,
  },
  {
    id: 3,
    title: "React Crash Course",
    category: "YouTube",
    description: "Complete React tutorial playlist.",
    favorite: true,
  },
];

function ResourceList() {
  return (
    <div className="grid gap-6">

      {resources.map((resource) => (
        <ResourceCard
          key={resource.id}
          resource={resource}
        />
      ))}

    </div>
  );
}

export default ResourceList;