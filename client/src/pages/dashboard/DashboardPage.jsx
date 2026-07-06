import Sidebar from "../../components/dashboard/Sidebar";
import Topbar from "../../components/dashboard/Topbar";
import WelcomeCard from "../../components/dashboard/WelcomeCard";

import QuickStats from "../../components/dashboard/QuickStats";

import GoalsCard from "../../components/dashboard/GoalsCard";
import ProgressSection from "../../components/dashboard/ProgressSection";
import UpcomingCard from "../../components/dashboard/UpcomingCard";
import RecentActivity from "../../components/dashboard/RecentActivity";
function DashboardPage() {
  return (
    <div className="flex bg-[#020617] min-h-screen">

      <Sidebar />

      <main className="flex-1 bg-[#020617] p-8">

  <Topbar />

  <div className="mt-8">
    <WelcomeCard />
  </div>
  <div className="mt-8">
  <QuickStats />
</div>
<div className="mt-8 grid gap-8 lg:grid-cols-2">

  <GoalsCard />

  <UpcomingCard />

</div>

<div className="mt-8">
  <ProgressSection />
</div>
<div className="mt-8">
  <RecentActivity />
</div>
</main>

    </div>
  );
}

export default DashboardPage;