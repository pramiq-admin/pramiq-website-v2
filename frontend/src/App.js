import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { BriefProvider } from "@/context/BriefContext";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { RouteMeta } from "@/components/site/RouteMeta";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { BriefDrawer } from "@/components/site/BriefDrawer";
import Home from "@/pages/Home";
import Frameworks from "@/pages/Frameworks";
import FrameworkDetail from "@/pages/FrameworkDetail";
import Sectors from "@/pages/Sectors";
import SectorDetail from "@/pages/SectorDetail";
import Impact from "@/pages/Impact";
import Partners from "@/pages/Partners";
import Company from "@/pages/Company";
import Team from "@/pages/Team";
import Contact from "@/pages/Contact";
import Utility from "@/pages/Utility";
import Legal from "@/pages/Legal";

function App() {
  return (
    <BrowserRouter>
      <BriefProvider>
        <SmoothScroll />
        <RouteMeta />
        <Nav />
        <main className="min-h-screen bg-white">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/frameworks" element={<Frameworks />} />
            <Route path="/frameworks/inspectioniq" element={<Navigate to="/products/inspectioniq" replace />} />
            <Route path="/products/:slug" element={<FrameworkDetail />} />
            <Route path="/products" element={<Navigate to="/products/inspectioniq" replace />} />
            <Route path="/frameworks/:slug" element={<FrameworkDetail />} />
            <Route path="/sectors" element={<Sectors />} />
            <Route path="/sectors/:slug" element={<SectorDetail />} />
            <Route path="/pedigree" element={<Impact />} />
            <Route path="/impact" element={<Navigate to="/pedigree" replace />} />
            <Route path="/founder-pedigree" element={<Navigate to="/pedigree" replace />} />
            <Route path="/partners" element={<Partners />} />
            <Route path="/about" element={<Company />} />
            <Route path="/about/team" element={<Team />} />
            <Route path="/about/team/:member" element={<Team />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/legal/:slug" element={<Legal />} />
            <Route path="/legal" element={<Navigate to="/legal/privacy-notice" replace />} />
            <Route path="/privacy" element={<Navigate to="/legal/privacy-notice" replace />} />
            <Route path="*" element={<Utility />} />
          </Routes>
        </main>
        <Footer />
        <BriefDrawer />
        <Toaster position="bottom-center" />
      </BriefProvider>
    </BrowserRouter>
  );
}

export default App;
