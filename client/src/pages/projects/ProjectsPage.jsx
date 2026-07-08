import MainLayout from "../../components/layout/MainLayout";
import ProjectsHeader from "../../components/projects/ProjectsHeader";
import ProjectStats from "../../components/projects/ProjectStats";
import ProjectFilter from "../../components/projects/ProjectFilter";
import ProjectList from "../../components/projects/ProjectList";

function ProjectsPage() {
  return (
      <MainLayout>

        <div className="mt-8">
          <ProjectsHeader />
        </div>

        <div className="mt-8">
          <ProjectStats />
        </div>

        <div className="mt-8">
          <ProjectFilter />
        </div>

        <div className="mt-8">
          <ProjectList />
        </div>

        </MainLayout>
  );
}

export default ProjectsPage;