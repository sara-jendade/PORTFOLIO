import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import AppRoutes from "./components/AppRoutes";
import { SmoothScrollProvider } from "./components/SmoothScroll";
import CustomCursor from "./components/effects/CustomCursor";
import CursorGlow from "./components/effects/CursorGlow";
import Loader from "./components/effects/Loader";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <SmoothScrollProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-wine-light focus:px-5 focus:py-3 focus:text-sm focus:text-white"
          >
            Skip to content
          </a>

          <div className="relative min-h-screen overflow-x-clip">
            <CursorGlow />
            <div className="grain-overlay" aria-hidden="true" />
            <ScrollProgress />
            <Navbar />
            <AppRoutes />
            <Footer />
            <CustomCursor />
          </div>

          {loading && <Loader onComplete={() => setLoading(false)} />}
        </SmoothScrollProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
