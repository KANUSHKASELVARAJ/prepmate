import MainLayout from "../../components/layout/MainLayout";

import RoadmapHeader from "../../components/roadmap/RoadmapHeader";
import RoadmapStats from "../../components/roadmap/RoadmapStats";
import RoadmapTimeline from "../../components/roadmap/RoadmapTimeline";
import RoadmapList from "../../components/roadmap/RoadmapList";

function RoadmapPage() {
  return (
    <MainLayout>
      <div className="mt-8">
        <RoadmapHeader />
      </div>

      <div className="mt-8">
        <RoadmapStats />
      </div>

      <div className="mt-8">
        <RoadmapTimeline />
      </div>

      <div className="mt-8">
        <RoadmapList />
      </div>
    </MainLayout>
  );
}

export default RoadmapPage;