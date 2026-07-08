import MainLayout from "../../components/layout/MainLayout";

import CompanyHeader from "../../components/company/CompanyHeader";
import CompanyStats from "../../components/company/CompanyStats";
import CompanyFilter from "../../components/company/CompanyFilter";
import CompanyList from "../../components/company/CompanyList";

function CompanyTrackerPage() {
  return (
    <MainLayout>

      <div className="mt-8">
        <CompanyHeader />
      </div>

      <div className="mt-8">
        <CompanyStats />
      </div>

      <div className="mt-8">
        <CompanyFilter />
      </div>

      <div className="mt-8">
        <CompanyList />
      </div>

    </MainLayout>
  );
}

export default CompanyTrackerPage;