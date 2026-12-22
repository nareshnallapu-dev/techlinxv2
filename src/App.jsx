import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ContactModal from "./components/ContactModal.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import EnterpriseSolutions from "./pages/EnterpriseSolutions.jsx";
import EnterpriseIntegrations from "./pages/EnterpriseIntegrations.jsx";
import AiAutomation from "./pages/AiAutomation.jsx";
import QaEngineering from "./pages/QaEngineering.jsx";
import CaseStudies from "./pages/CaseStudies.jsx";
import Insights from "./pages/Insights.jsx";
import InsightArticle from "./pages/InsightArticle.jsx";
import AdminServices from "./pages/AdminServices.jsx";
import NotFound from "./pages/NotFound.jsx";

// Scrolls to the #hash target on navigation, or to the top for a new page.
function ScrollToHash() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash, key]);
  return null;
}

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = () => setContactOpen(true);

  return (
    <div className="min-h-screen overflow-x-clip">
      <ScrollToHash />
      <Navbar onContact={openContact} />
      <main>
        <Routes>
          <Route path="/" element={<Home onContact={openContact} />} />
          <Route path="/about" element={<About onContact={openContact} />} />
          <Route
            path="/solutions/enterprise-solutions"
            element={<EnterpriseSolutions onContact={openContact} />}
          />
          <Route
            path="/solutions/enterprise-integrations"
            element={<EnterpriseIntegrations onContact={openContact} />}
          />
          <Route
            path="/solutions/ai-automation"
            element={<AiAutomation onContact={openContact} />}
          />
          <Route
            path="/solutions/qa-engineering"
            element={<QaEngineering onContact={openContact} />}
          />
          <Route
            path="/resources/case-studies"
            element={<CaseStudies onContact={openContact} />}
          />
          <Route
            path="/resources/insights"
            element={<Insights onContact={openContact} />}
          />
          <Route
            path="/resources/insights/:slug"
            element={<InsightArticle onContact={openContact} />}
          />
          <Route
            path="/managed-services/admin-services"
            element={<AdminServices onContact={openContact} />}
          />
          <Route path="*" element={<NotFound onContact={openContact} />} />
        </Routes>
      </main>
      <Footer />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
