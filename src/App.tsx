import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import ProductDetailPage from "./pages/ProductDetailPage";
import ImporterPage from "./pages/ImporterPage";
import SettingsPage from "./pages/SettingsPage";
import ZombiProductsPage from "./pages/ZombiProductsPage";
import AttributeNormalizationPage from "./pages/AttributeNormalizationPage";
import BundlesPage from "./pages/BundlesPage";
import ChannelRulesPage from "./pages/ChannelRulesPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/productos/:id" element={<ProductDetailPage />} />
          <Route path="/importador" element={<ImporterPage />} />
          <Route path="/configuracion" element={<SettingsPage />} />
          <Route path="/inteligencia/zombis" element={<ZombiProductsPage />} />
          <Route path="/contenidos/normalizacion" element={<AttributeNormalizationPage />} />
          <Route path="/contenidos/bundles" element={<BundlesPage />} />
          <Route path="/canales/reglas" element={<ChannelRulesPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
