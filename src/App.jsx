import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollManager from "./components/ScrollManager.jsx";
import SettingsProvider from "./context/SettingsProvider.jsx";
import Construccion from "./pages/Construccion.jsx";
import Contacto from "./pages/Contacto.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import ProyectoDetalle from "./pages/ProyectoDetalle.jsx";
import SistemaRestaurante from "./pages/SistemaRestaurante.jsx";
import Tecnologia from "./pages/Tecnologia.jsx";

const AdminApp = lazy(() => import("./pages/admin/AdminApp.jsx"));

function App() {
  return (
    <BrowserRouter>
      <SettingsProvider>
        <ScrollManager />
        <Suspense fallback={<div className="min-h-screen bg-black" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/construccion" element={<Construccion />} />
            <Route path="/tecnologia" element={<Tecnologia />} />
            <Route path="/construccion/proyecto/:slug" element={<ProyectoDetalle />} />
            <Route path="/tecnologia/proyecto/sistema-restaurante" element={<SistemaRestaurante />} />
            <Route path="/tecnologia/proyecto/:slug" element={<ProyectoDetalle />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/admin/*" element={<AdminApp />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </SettingsProvider>
    </BrowserRouter>
  );
}

export default App;
