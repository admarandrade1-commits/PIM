import { Toaster } from "@/shared/components/ui/toaster";
import { Toaster as Sonner } from "@/shared/components/ui/sonner";
import { TooltipProvider } from "@/shared/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const CatalogPage = lazy(() => import("./features/catalog"));
const ProductDetailPage = lazy(() => import("./features/product-detail"));
const ImporterPage = lazy(() => import("./features/importer"));
const SettingsPage = lazy(() => import("./features/settings"));
const ZombiProductsPage = lazy(() => import("./features/zombie-products"));
const AttributeNormalizationPage = lazy(() => import("./features/attribute-normalization"));
const BundlesPage = lazy(() => import("./features/bundles"));
const ChannelRulesPage = lazy(() => import("./features/channel-rules"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

// Polyfill para draft-js (DraftWysiwyg): define global en window para evitar errores en Vite/Bun
declare global {
  interface Window { global: any }
}
if (typeof window !== 'undefined' && typeof window.global === 'undefined') {
  window.global = window;
}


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
