import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Production from "./pages/Production";
import ProjectTracking from "./pages/ProjectTracking";
import SupplyChain from "./pages/SupplyChain";
import Analytics from "./pages/Analytics";
import Integrations from "./pages/Integrations";
import QualityControl from "./pages/QualityControl";
import UserRoles from "./pages/UserRoles";
import NotFound from "./pages/NotFound";
import AppSidebar from "./components/layout/AppSidebar";

const queryClient = new QueryClient();

const AppLayout = () => {
  const location = useLocation();
  const isLogin = location.pathname === "/login";

  if (isLogin) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
      </Routes>
    );
  }

  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/production" element={<Production />} />
        <Route path="/projects" element={<ProjectTracking />} />
        <Route path="/supply-chain" element={<SupplyChain />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/integrations" element={<Integrations />} />
        <Route path="/quality" element={<QualityControl />} />
        <Route path="/user-roles" element={<UserRoles />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
