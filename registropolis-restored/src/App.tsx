import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { SidebarProvider } from "@/context/SidebarContext";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Setup from "./pages/Setup";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import Messages from "./pages/Messages";
import Admin from "./pages/Admin";
import RealEstate from "./pages/RealEstate";
import Jobs from "./pages/Jobs";
import Marketplace from "./pages/Marketplace";
import Taxi from "./pages/Taxi";
import Events from "./pages/Events";
import { useEffect } from "react";

// Framer Motion for animations
import { AnimatePresence } from "framer-motion";

// Set app title to Registropolis
document.title = "Registropolis - All-in-One Platform";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

// Apply light theme only
const LightThemeInitializer = () => {
  useEffect(() => {
    try {
      // Set light theme only
      const root = window.document.documentElement;
      
      // Clear existing theme classes
      root.classList.remove('dark');
      
      // Set light theme class
      root.classList.add('light');
      
      // Clean up any legacy attributes
      document.documentElement.removeAttribute('data-accent-color');
      document.documentElement.removeAttribute('data-text-size');
      
      // Set CSS variables for consistent theming
      root.style.setProperty('--background', '0 0% 100%');
      root.style.setProperty('--foreground', '222.2 84% 4.9%');
      root.style.setProperty('--primary', '221.2 83.2% 53.3%');
      root.style.setProperty('--primary-foreground', '210 40% 98%');
      
    } catch (error) {
      console.warn('Theme initialization failed:', error);
    }
  }, []);

  return null;
};

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <SidebarProvider>
            <LightThemeInitializer />
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <AnimatePresence mode="wait">
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/setup" element={<Setup />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/messages" element={<Messages />} />
                  <Route path="/marketplace" element={<Marketplace />} />
                  <Route path="/taxi" element={<Taxi />} />
                  <Route path="/jobs" element={<Jobs />} />
                  <Route path="/real-estate" element={<RealEstate />} />
                  <Route path="/events" element={<Events />} />
                  <Route path="/admin" element={<Admin />} />
                  <Route path="/404" element={<NotFound />} />
                  <Route path="*" element={<Navigate to="/404" replace />} />
                </Routes>
              </AnimatePresence>
            </BrowserRouter>
          </SidebarProvider>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;

