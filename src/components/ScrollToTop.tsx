// src/components/ScrollToTop.tsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * ScrollToTop
 *
 * Cada vez que cambia la ruta, hace scroll al inicio de la página.
 * Monta este componente dentro de BrowserRouter (por ejemplo en App.tsx).
 */
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Instantáneo para evitar parpadeos; cambia a "smooth" si prefieres animación
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return null;
};

export default ScrollToTop;
