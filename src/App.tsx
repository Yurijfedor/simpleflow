import { Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import Process from "./components/sections/Process";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import LegalPage from "./pages/LegalPage";
import Seo from "./components/layout/Seo";
import AdminRoute from "./components/admin/AdminRoute";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import LeadsTable from "./components/admin/LeadsTable";
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import Portfolio from "./components/sections/Portfolio";
import SimpleFlowStart from "./components/sections/SimpleFlowStart";
import ParticleBackground from "./components/layout/ParticleBackground";
import MarketingPage from "./pages/MarketingPage";
import PricingPage from "./pages/PricingPage";
import MarketingApprovalPage from "./pages/admin/MarketingApprovalPage";
import MarketingClientRoute from "./components/marketing/portal/MarketingClientRoute";
import PortalLoginPage from "./pages/portal/PortalLoginPage";
import MarketingPortalPage from "./pages/portal/MarketingPortalPage";
import PortalEntryRoute from "./components/marketing/portal/PortalEntryRoute";

function HomePage() {
  return (
    <>
      <Header />
      <ParticleBackground />
      <main>
        <Hero />
        <SimpleFlowStart />
        <Services />
        <Portfolio />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function AdminDashboardPage() {
  return (
    <main>
      <header>
        <h1>SimpleFlow CRM</h1>
        <p>Manage your customer inquiries.</p>
      </header>

      <LeadsTable />
    </main>
  );
}

function App() {
  return (
    <>
      <Seo />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/marketing" element={<MarketingPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/impressum" element={<LegalPage />} />
        <Route path="/datenschutz" element={<LegalPage />} />

        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/reset-password" element={<ResetPasswordPage />} />

        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/marketing" element={<MarketingApprovalPage />} />
        </Route>
        <Route path="/portal" element={<PortalEntryRoute />} />
        <Route path="/portal/login" element={<PortalLoginPage />} />

        <Route element={<MarketingClientRoute />}>
          <Route path="/portal/marketing" element={<MarketingPortalPage />} />
        </Route>

        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  );
}

export default App;
