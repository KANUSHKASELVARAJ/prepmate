import MainLayout from "../../components/layout/MainLayout";

import ResourcesHeader from "../../components/resources/ResourcesHeader";
import ResourcesStats from "../../components/resources/ResourcesStats";
import ResourcesFilter from "../../components/resources/ResourcesFilter";
import ResourceList from "../../components/resources/ResourceList";

function ResourcesPage() {
  return (
      <MainLayout>

        <div className="mt-8">
          <ResourcesHeader />
        </div>

        <div className="mt-8">
          <ResourcesStats />
        </div>

        <div className="mt-8">
          <ResourcesFilter />
        </div>

        <div className="mt-8">
          <ResourceList />
        </div>

      </MainLayout>
  );
}

export default ResourcesPage;