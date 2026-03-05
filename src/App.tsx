import { Toaster } from "@/shared/components/ui/toaster";
import { Toaster as Sonner } from "@/shared/components/ui/sonner";
import { TooltipProvider } from "@/shared/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const CatalogPage = lazy(() => import("./features/catalog"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetailPage"));
const ImporterPage = lazy(() => import("./pages/ImporterPage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));
const ZombiProductsPage = lazy(() => import("./pages/ZombiProductsPage"));
const AttributeNormalizationPage = lazy(() => import("./pages/AttributeNormalizationPage"));
const BundlesPage = lazy(() => import("./pages/BundlesPage"));
const ChannelRulesPage = lazy(() => import("./pages/ChannelRulesPage"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});


const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />}/>
          <Route path="/catalog" element={<Suspense fallback={<LoadingSpinner />}><CatalogPage /></Suspense>} />
          <Route path="/productos/:id" element={<Suspense fallback={<LoadingSpinner />}><ProductDetailPage /></Suspense>} />
          <Route path="/importador" element={<Suspense fallback={<LoadingSpinner />}><ImporterPage /></Suspense>} />
          <Route path="/configuracion" element={<Suspense fallback={<LoadingSpinner />}><SettingsPage /></Suspense>} />
          <Route path="/inteligencia/zombis" element={<Suspense fallback={<LoadingSpinner />}><ZombiProductsPage /></Suspense>} />
          <Route path="/contenidos/normalizacion" element={<Suspense fallback={<LoadingSpinner />}><AttributeNormalizationPage /></Suspense>} />
          <Route path="/contenidos/bundles" element={<Suspense fallback={<LoadingSpinner />}><BundlesPage /></Suspense>} />
          <Route path="/canales/reglas" element={<Suspense fallback={<LoadingSpinner />}><ChannelRulesPage /></Suspense>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
