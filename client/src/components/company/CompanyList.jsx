import CompanyCard from "./CompanyCard";

const companies = [
  {
    id: 1,
    name: "Google",
    role: "Software Engineer Intern",
    dream: true,
    status: "Preparing",
    oa: "15 Aug",
    technical: "20 Aug",
    hr: "25 Aug",
    notes: "Revise Graphs & Dynamic Programming",
  },
  {
    id: 2,
    name: "Microsoft",
    role: "SDE Intern",
    dream: true,
    status: "Applied",
    oa: "18 Aug",
    technical: "-",
    hr: "-",
    notes: "Practice System Design basics",
  },
];

function CompanyList() {
  return (
    <div className="grid gap-6">

      {companies.map((company) => (
        <CompanyCard
          key={company.id}
          company={company}
        />
      ))}

    </div>
  );
}

export default CompanyList;