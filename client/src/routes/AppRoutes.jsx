import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthPage from "../pages/auth/AuthPage";
import LandingPage from "../pages/landing/LandingPage";
import DashboardPage from "../pages/dashboard/DashboardPage";
import DSAPage from "../pages/dsa/DSAPage";
import ResumePage from "../pages/resume/ResumePage";
import CompanyTrackerPage from "../pages/company/CompanyTrackerPage";
import ProjectsPage from "../pages/projects/ProjectsPage";
import RoadmapPage from "../pages/roadmap/RoadmapPage";
import ResourcesPage from "../pages/resources/ResourcesPage";
import AptitudePage from "../pages/aptitude/AptitudePage";
import CoreSubjectsPage from "../pages/core/CoreSubjectsPage";
import InternshipPage from "../pages/internship/InternshipPage";
import ContestPage from "../pages/contest/ContestPage";
import ProfilePage from "../pages/profile/ProfilePage";
function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/dsa" element={<DSAPage />} />
     <Route path="/resume" element={<ResumePage />} />
      <Route
          path="/company"
          element={<CompanyTrackerPage />}
        />
         <Route
          path="/projects"
          element={<ProjectsPage />}
        />
        <Route
          path="/roadmap"
          element={<RoadmapPage />}
        />
          <Route
          path="/resources"
          element={<ResourcesPage />}
        />
        <Route
  path="/aptitude"
  element={<AptitudePage />}
/>
<Route
  path="/core"
  element={<CoreSubjectsPage />}
/>
<Route
  path="/internship"
  element={<InternshipPage />}
/>
<Route path="/contest" element={<ContestPage />} />
<Route
  path="/profile"
  element={<ProfilePage />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;