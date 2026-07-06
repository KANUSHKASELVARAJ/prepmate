import Sidebar from "../../components/dashboard/Sidebar";
import Topbar from "../../components/dashboard/Topbar";

import CompanyHeader from "../../components/company/CompanyHeader";
import CompanyStats from "../../components/company/CompanyStats";
import CompanyFilter from "../../components/company/CompanyFilter";
import CompanyList from "../../components/company/CompanyList";

function CompanyTrackerPage() {
  return (
    <div className="flex min-h-screen bg-[#020617]">

      <Sidebar />

      <main className="flex-1 overflow-y-auto p-8">

        <Topbar />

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

      </main>

    </div>
  );
}

export default CompanyTrackerPage;