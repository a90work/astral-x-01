import { useEffect, useLayoutEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Loader } from "@/components/Loader";
import { Cursor } from "@/components/Cursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import Home from "@/pages/Home";
import Machine from "@/pages/Machine";
import Engineering from "@/pages/Engineering";
import Origin from "@/pages/Origin";
import Gallery from "@/pages/Gallery";
import Capture from "@/pages/Capture";

const TITLES: Record<string, string> = {
  "/": "ASTRAL X-01 — Beyond the Horizon",
  "/machine": "The Machine — ASTRAL X-01",
  "/engineering": "Engineering — ASTRAL X-01",
  "/origin": "Our Origin — ASTRAL",
  "/gallery": "Gallery — ASTRAL X-01",
};

export default function App() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    document.title = TITLES[pathname] ?? TITLES["/"];
    const id = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => clearTimeout(id);
  }, [pathname]);

  if (pathname === "/capture") {
    // chrome-less route used to render gallery stills from the real model (tools/capture-gallery.mjs)
    return (
      <Routes>
        <Route path="/capture" element={<Capture />} />
      </Routes>
    );
  }

  return (
    <>
      <Loader />
      <Cursor />
      <ScrollProgress />
      <Nav />
      <main key={pathname} className="page-enter min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/machine" element={<Machine />} />
          <Route path="/engineering" element={<Engineering />} />
          <Route path="/origin" element={<Origin />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
