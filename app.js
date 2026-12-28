import React, { useEffect } from "react";
import Lenis from "lenis";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider, useLang } from "@/i18n";
import { Toaster } from "@/components/ui/sonner";
import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import MarqueeBand from "@/components/site/MarqueeBand";
import Experience from "@/components/site/Experience";
import Bento from "@/components/site/Bento";
import Programs from "@/components/site/Programs";
import Journey from "@/components/site/Journey";
import Testimonials from "@/components/site/Testimonials";
import Booking from "@/components/site/Booking";
import FAQ from "@/components/site/FAQ";
import Footer from "@/components/site/Footer";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-paper text-ink p-8">
          <p className="font-display text-2xl">حدث خطأ غير متوقع — يرجى تحديث الصفحة</p>
        </div>
      );
    }
    return this.props.children;
  }
}

function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, touchMultiplier: 1.2 });
    window.__lenis = lenis;
    let raf;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);
  return null;
}

function Site() {
  const { lang } = useLang();
  return (
    <div key={lang} className="grain relative bg-paper text-ink">
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <MarqueeBand />
        <Experience />
        <Bento />
        <Programs />
        <Journey />
        <Testimonials />
        <Booking />
        <FAQ />
      </main>
      <Footer />
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <LanguageProvider>
          <Routes>
            <Route path="/" element={<Site />} />
          </Routes>
        </LanguageProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
