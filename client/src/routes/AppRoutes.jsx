import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthPage from "../pages/auth/AuthPage";
import LandingPage from "../pages/landing/LandingPage";
import DashboardPage from "../pages/dashboard/DashboardPage";
import DSAPage from "../pages/dsa/DSAPage";
import ResumePage from "../pages/resume/ResumePage";
import CompanyTrackerPage from "../pages/company/CompanyTrackerPage";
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
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;