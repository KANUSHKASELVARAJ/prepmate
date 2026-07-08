import MainLayout from "../../components/layout/MainLayout";

import ContestHeader from "../../components/contest/ContestHeader";
import ContestStats from "../../components/contest/ContestStats";
import ContestGraph from "../../components/contest/ContestGraph";
import ContestList from "../../components/contest/ContestList";

function ContestPage() {
  return (
      <MainLayout>

        <div className="mt-8">
          <ContestHeader />
        </div>

        <div className="mt-8">
          <ContestStats />
        </div>

        <div className="mt-8">
          <ContestGraph />
        </div>

        <div className="mt-8">
          <ContestList />
        </div>

        </MainLayout>
  );
}

export default ContestPage;