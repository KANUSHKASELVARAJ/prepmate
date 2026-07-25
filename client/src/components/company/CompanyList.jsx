import { useEffect } from "react";
import CompanyCard from "./CompanyCard";
import { getCompanies } from "../../services/companyService";

function CompanyList({
  companies,
  setCompanies,
  refresh,
  onEdit,
}) {

  const fetchCompanies = async () => {
    try {
      const res = await getCompanies();
      setCompanies(res.data.companies);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, [refresh]);

  return (
    <div className="grid gap-6">

      {companies.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center text-gray-400">
          No companies added yet.
        </div>
      ) : (
        companies.map((company) => (
          <CompanyCard
            key={company._id}
            company={company}
            onEdit={onEdit}
            onDelete={fetchCompanies}
          />
        ))
      )}

    </div>
  );
}

export default CompanyList;