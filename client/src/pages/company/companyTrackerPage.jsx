import { useState } from "react";

import MainLayout from "../../components/layout/MainLayout";

import CompanyHeader from "../../components/company/CompanyHeader";
import CompanyStats from "../../components/company/CompanyStats";
//import CompanyFilter from "../../components/company/CompanyFilter";
import CompanyList from "../../components/company/CompanyList";
import AddCompanyModal from "../../components/company/AddCompanyModal";

function CompanyTrackerPage() {
  const [companies, setCompanies] = useState([]);

  const [refresh, setRefresh] = useState(false);

  const [openModal, setOpenModal] = useState(false);

  const [selectedCompany, setSelectedCompany] = useState(null);

  const [isEditing, setIsEditing] = useState(false);

  return (
    <MainLayout>

      <div className="mt-8">
        <CompanyHeader
          onAdd={() => {
            setSelectedCompany(null);
            setIsEditing(false);
            setOpenModal(true);
          }}
        />
      </div>

      <div className="mt-8">
        <CompanyStats companies={companies} />
      </div>

     

      <div className="mt-8">
        <CompanyList
          companies={companies}
          setCompanies={setCompanies}
          refresh={refresh}
          onEdit={(company) => {
            setSelectedCompany(company);
            setIsEditing(true);
            setOpenModal(true);
          }}
        />
      </div>

      <AddCompanyModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        company={selectedCompany}
        isEditing={isEditing}
        onCompanyAdded={() => {
          setRefresh((prev) => !prev);
        }}
      />

    </MainLayout>
  );
}

export default CompanyTrackerPage;