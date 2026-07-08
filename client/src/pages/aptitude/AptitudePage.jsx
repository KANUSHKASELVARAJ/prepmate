import MainLayout from "../../components/layout/MainLayout";
import AptitudeHeader from "../../components/aptitude/AptitudeHeader";
import AptitudeStats from "../../components/aptitude/AptitudeStats";
import AptitudeFilter from "../../components/aptitude/AptitudeFilter";
import AptitudeList from "../../components/aptitude/AptitudeList";

function AptitudePage() {
  return (
    <MainLayout>

        <div className="mt-8">
          <AptitudeHeader />
        </div>

        <div className="mt-8">
          <AptitudeStats />
        </div>

        <div className="mt-8">
          <AptitudeFilter />
        </div>

        <div className="mt-8">
          <AptitudeList />
        </div>

     

    
      </MainLayout>
  );
}

export default AptitudePage;