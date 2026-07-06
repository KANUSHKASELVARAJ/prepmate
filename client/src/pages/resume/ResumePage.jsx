import Sidebar from "../../components/dashboard/Sidebar";
import Topbar from "../../components/dashboard/Topbar";

import ResumeHeader from "../../components/resume/ResumeHeader";
import ResumeSidebar from "../../components/resume/ResumeSidebar";
import PersonalInfo from "../../components/resume/PersonalInfo";
import EducationForm from "../../components/resume/EducationForm";
import SkillsForm from "../../components/resume/SkillsForm";
import ProjectsForm from "../../components/resume/ProjectsForm";
import ExperienceForm from "../../components/resume/ExperienceForm";
import CertificationsForm from "../../components/resume/CertificationsForm";
import AchievementsForm from "../../components/resume/AchievementsForm";
import ResumePreview from "../../components/resume/ResumePreview";

function ResumePage() {
  return (
    <div className="flex min-h-screen bg-[#020617]">
      {/* Dashboard Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <Topbar />

        <div className="mt-8">
          <ResumeHeader />
        </div>

        {/* Resume Layout */}
        <div className="mt-8 grid gap-8 lg:grid-cols-4">
          {/* Left Sidebar */}
          <div className="lg:col-span-1">
            <ResumeSidebar />
          </div>

          {/* Resume Forms */}
          <div className="space-y-8 lg:col-span-3">
            <PersonalInfo />

            <EducationForm />

            <SkillsForm />

            <ProjectsForm />

            <ExperienceForm />

            <CertificationsForm />

            <AchievementsForm />

            <ResumePreview />
          </div>
        </div>
      </main>
    </div>
  );
}

export default ResumePage;