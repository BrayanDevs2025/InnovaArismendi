import { Link } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Página no encontrada");
  return (
    <div className="bg-black text-white min-h-screen flex flex-col items-center justify-center px-8 text-center">
      <p className="text-8xl font-black text-orange-400">404</p>
      <h1 className="mt-4 text-3xl font-bold">Página no encontrada</h1>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link to="/" className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-xl font-bold">Ir al inicio</Link>
        <Link to="/construccion" className="border border-orange-500 px-8 py-4 rounded-xl hover:bg-orange-500/10">Construcción</Link>
        <Link to="/tecnologia" className="border border-cyan-500 px-8 py-4 rounded-xl hover:bg-cyan-500/10">Tecnología</Link>
      </div>
    </div>
  );
}
