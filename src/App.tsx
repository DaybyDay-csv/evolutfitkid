import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AvisoLegal from "./pages/legal/AvisoLegal";
import PoliticaPrivacidad from "./pages/legal/PoliticaPrivacidad";
import CondicionesServicio from "./pages/legal/CondicionesServicio";
import PoliticaCookies from "./pages/legal/PoliticaCookies";
import EliminarDatos from "./pages/legal/EliminarDatos";
import QueEsElFitkid from "./pages/QueEsElFitkid";
import Prueba from "./pages/Prueba";
import Precios from "./pages/Precios";
import DanzaNinosMadrid from "./pages/DanzaNinosMadrid";
import GimnasiaArtisticaBoadilla from "./pages/GimnasiaArtisticaBoadilla";
import FitkidBoadilla from "./pages/FitkidBoadilla";
import FitkidPozuelo from "./pages/FitkidPozuelo";
import FitkidAdultos from "./pages/FitkidAdultos";
import EscuelaFitkid from "./pages/EscuelaFitkid";
import CompeticionFitkid from "./pages/CompeticionFitkid";
import Premium30 from "./pages/Premium30";

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    {/* Landings de contenido (SEO/AEO) */}
    <Route path="/que-es-el-fitkid" element={<QueEsElFitkid />} />
    <Route path="/prueba" element={<Prueba />} />
    <Route path="/precios" element={<Precios />} />
    <Route path="/clases-de-danza-para-ninos-madrid" element={<DanzaNinosMadrid />} />
    <Route path="/gimnasia-artistica-ninos-boadilla" element={<GimnasiaArtisticaBoadilla />} />
    <Route path="/fitkid-boadilla-del-monte" element={<FitkidBoadilla />} />
    <Route path="/fitkid-pozuelo-de-alarcon" element={<FitkidPozuelo />} />
    <Route path="/fitkid-adultos-madrid" element={<FitkidAdultos />} />
    <Route path="/escuela-fitkid-4-12" element={<EscuelaFitkid />} />
    <Route path="/competicion-fitkid" element={<CompeticionFitkid />} />
    <Route path="/premium-30" element={<Premium30 />} />
    {/* Páginas legales */}
    <Route path="/aviso-legal" element={<AvisoLegal />} />
    <Route path="/politica-de-privacidad" element={<PoliticaPrivacidad />} />
    <Route path="/condiciones-de-servicio" element={<CondicionesServicio />} />
    <Route path="/politica-de-cookies" element={<PoliticaCookies />} />
    <Route path="/eliminar-datos" element={<EliminarDatos />} />
    {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
    <Route path="*" element={<NotFound />} />
  </Routes>
);

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
