import Sidebar from "../../components/dashboard/Sidebar";
import Topbar from "../../components/dashboard/Topbar";

import DSAHeader from "../../components/dsa/DSAHeader";
import DSAStats from "../../components/dsa/DSAStats";
import FilterBar from "../../components/dsa/FilterBar";
import ProblemList from "../../components/dsa/ProblemList";
import RevisionCard from "../../components/dsa/RevisionCard";
import CheatSheetCard from "../../components/dsa/CheatSheetCard";
import ProgressChart from "../../components/dsa/ProgressChart";

function DSAPage() {
  return (
    <div className="flex min-h-screen bg-[#020617]">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">

        <Topbar />

        <div className="mt-8">
          <DSAHeader />
        </div>

        <div className="mt-8">
          <DSAStats />
        </div>

        <div className="mt-8">
          <FilterBar />
        </div>

        <div className="mt-8">
          <ProblemList />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">

          <RevisionCard />

          <CheatSheetCard />

        </div>

        <div className="mt-8">
          <ProgressChart />
        </div>

      </main>

    </div>
  );
}

export default DSAPage;