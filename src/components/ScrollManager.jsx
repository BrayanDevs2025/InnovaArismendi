import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Al cambiar de página sube al inicio; si la URL trae #ancla, baja hasta ella. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = hash && document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}
