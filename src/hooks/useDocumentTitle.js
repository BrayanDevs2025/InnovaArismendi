import { useEffect } from "react";

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | TecnoSoluciones Integrales` : "TecnoSoluciones Integrales";
  }, [title]);
}
