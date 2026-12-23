import { Route, Routes } from "react-router-dom";
import AdminLayout from "../../components/admin/AdminLayout";
import RequireAdmin from "../../components/admin/RequireAdmin";
import AuthProvider from "../../context/AuthProvider";
import FeedbackProvider from "../../context/FeedbackProvider";
import NotFound from "../NotFound";
import Categories from "./Categories";
import Dashboard from "./Dashboard";
import Login from "./Login";
import Photos from "./Photos";
import ProjectForm from "./ProjectForm";
import Projects from "./Projects";
import Requests from "./Requests";
import Settings from "./Settings";

/** Todo el panel se descarga solo al entrar en /admin. */
export default function AdminApp() {
  return (
    <AuthProvider>
      <FeedbackProvider>
        <Routes>
          <Route path="login" element={<Login />} />
          <Route element={<RequireAdmin />}>
            <Route element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="proyectos" element={<Projects key="todos" />} />
              <Route path="construccion" element={<Projects key="construccion" area="construccion" />} />
              <Route path="tecnologia" element={<Projects key="tecnologia" area="tecnologia" />} />
              <Route path="proyectos/nuevo" element={<ProjectForm />} />
              <Route path="proyectos/:id" element={<ProjectForm />} />
              <Route path="fotografias" element={<Photos />} />
              <Route path="categorias" element={<Categories />} />
              <Route path="solicitudes" element={<Requests />} />
              <Route path="configuracion" element={<Settings />} />
            </Route>
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </FeedbackProvider>
    </AuthProvider>
  );
}
