import MainLayout from "../../components/layout/MainLayout";
import CoreHeader from "../../components/core/CoreHeader";
import CoreStats from "../../components/core/CoreStats";
import CoreFilter from "../../components/core/CoreFilter";
import SubjectList from "../../components/core/SubjectList";

function CoreSubjectsPage() {
  return (
      <MainLayout>

        <div className="mt-8">
          <CoreHeader />
        </div>

        <div className="mt-8">
          <CoreStats />
        </div>

        <div className="mt-8">
          <CoreFilter />
        </div>

        <div className="mt-8">
          <SubjectList />
        </div>

       </MainLayout>
  );
}

export default CoreSubjectsPage;