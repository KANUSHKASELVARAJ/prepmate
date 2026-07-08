import MainLayout from "../../components/layout/MainLayout";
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
      <MainLayout>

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
        </MainLayout>
  );
}

export default ResumePage;