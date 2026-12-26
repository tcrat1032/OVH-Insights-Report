import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
const NotFound = lazy(() => import("./pages/NotFound"));
const PillarPage = lazy(() => import("./pages/PillarPage"));
const ServicePage = lazy(() => import("./pages/ServicePage"));
const DedicatedServers = lazy(() => import("./pages/DedicatedServers"));
const VPS = lazy(() => import("./pages/VPS"));
const ApplicationHosting = lazy(() => import("./pages/ApplicationHosting"));
const DatabaseHosting = lazy(() => import("./pages/DatabaseHosting"));
const StorageProvisioning = lazy(() => import("./pages/StorageProvisioning"));
const BackupAndDR = lazy(() => import("./pages/BackupAndDR"));
const Amc = lazy(() => import("./pages/Amc"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Auth = lazy(() => import("./pages/Auth"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const Dashboard = lazy(() => import("./pages/portal/Dashboard"));
const Quotes = lazy(() => import("./pages/portal/Quotes"));
const Tickets = lazy(() => import("./pages/portal/Tickets"));
const Profile = lazy(() => import("./pages/portal/Profile"));
const Admin = lazy(() => import("./pages/portal/Admin"));
const DynamicPage = lazy(() => import("./pages/DynamicPage"));
import ManagedPage from "./components/cms/ManagedPage";
const LegalPage = lazy(() => import("./pages/legal/LegalPage"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<ManagedPage slug="home"><Index /></ManagedPage>} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/data-center-services" element={<ManagedPage slug="data-center-services"><PillarPage /></ManagedPage>} />
          <Route path="/data-center-services/dedicated-servers" element={<ManagedPage slug="data-center-services/dedicated-servers"><DedicatedServers /></ManagedPage>} />
          <Route path="/data-center-services/vps" element={<ManagedPage slug="data-center-services/vps"><VPS /></ManagedPage>} />
          <Route path="/data-center-services/application-hosting" element={<ManagedPage slug="data-center-services/application-hosting"><ApplicationHosting /></ManagedPage>} />
          <Route path="/data-center-services/database-hosting" element={<ManagedPage slug="data-center-services/database-hosting"><DatabaseHosting /></ManagedPage>} />
          <Route path="/data-center-services/storage-provisioning" element={<ManagedPage slug="data-center-services/storage-provisioning"><StorageProvisioning /></ManagedPage>} />
          <Route path="/data-center-services/backup-and-dr" element={<ManagedPage slug="data-center-services/backup-and-dr"><BackupAndDR /></ManagedPage>} />
          <Route path="/hosting-services" element={<ManagedPage slug="hosting-services"><PillarPage /></ManagedPage>} />
          <Route path="/it-infrastructure" element={<ManagedPage slug="it-infrastructure"><PillarPage /></ManagedPage>} />
          <Route path="/it-infrastructure/amc" element={<ManagedPage slug="it-infrastructure/amc"><Amc /></ManagedPage>} />
          <Route path="/about" element={<ManagedPage slug="about"><About /></ManagedPage>} />
          <Route path="/contact" element={<ManagedPage slug="contact"><Contact /></ManagedPage>} />
          <Route path="/legal" element={<LegalPage />} />
          <Route path="/legal/:slug" element={<LegalPage />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/portal" element={<Dashboard />} />
          <Route path="/portal/quotes" element={<Quotes />} />
          <Route path="/portal/tickets" element={<Tickets />} />
          <Route path="/portal/profile" element={<Profile />} />
          <Route path="/admin" element={<Admin />} />
          {/* Generic service pages: /:pillar/:service — must stay after the
              hand-built pages above so those keep their own components. */}
          <Route path="/:pillarSlug/:serviceSlug" element={<ServicePage />} />
          <Route path="/:pageSlug" element={<DynamicPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
        <WhatsAppButton />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
