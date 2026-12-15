import { lazy, Suspense, useEffect, useLayoutEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Loader } from "@/components/Loader";
import { Cursor } from "@/components/Cursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const Home = lazy(() => import("@/pages/Home"));
const Machine = lazy(() => import("@/pages/Machine"));
const Engineering = lazy(() => import("@/pages/Engineering"));
const Origin = lazy(() => import("@/pages/Origin"));
const Gallery = lazy(() => import("@/pages/Gallery"));
const Capture = lazy(() => import("@/pages/Capture"));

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
    // Chrome-less route used to render gallery stills from the real model.
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#05070b]" />}>
        <Routes>
          <Route path="/capture" element={<Capture />} />
        </Routes>
      </Suspense>
    );
  }

  return (
    <>
      <Loader />
      <Cursor />
      <ScrollProgress />
      <Nav />
      <main key={pathname} className="page-enter min-h-screen">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/machine" element={<Machine />} />
            <Route path="/engineering" element={<Engineering />} />
            <Route path="/origin" element={<Origin />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
