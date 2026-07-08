import MainLayout from "../../components/layout/MainLayout";

import InternshipHeader from "../../components/internship/InternshipHeader";
import InternshipStats from "../../components/internship/InternshipStats";
import InternshipFilter from "../../components/internship/InternshipFilter";
import InternshipList from "../../components/internship/InternshipList";

function InternshipPage() {
  return (
      <MainLayout>

        <div className="mt-8">
          <InternshipHeader />
        </div>

        <div className="mt-8">
          <InternshipStats />
        </div>

        <div className="mt-8">
          <InternshipFilter />
        </div>

        <div className="mt-8">
          <InternshipList />
        </div>

        </MainLayout>
  );
}

export default InternshipPage;