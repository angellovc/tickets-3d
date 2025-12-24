"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { Suspense } from "react";

// Dynamic import for Three.js components (no SSR)
const TicketScene = dynamic(() => import("@/components/TicketScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen flex items-center justify-center bg-[#050510]">
      <div className="text-center">
        <div className="inline-block w-16 h-16 border-4 border-t-[#d4af37] border-r-[#e91e63] border-b-[#9c27b0] border-l-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-white/60 text-lg">Cargando tus entradas...</p>
      </div>
    </div>
  ),
});

export default function TicketsPage() {
  const router = useRouter();

  const handleBack = () => {
    router.push("/challenge-2");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050510]">
      {/* 3D Scene */}
      <Suspense fallback={null}>
        <TicketScene />
      </Suspense>

      {/* Overlay UI */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 p-6 md:p-8 pointer-events-auto">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <button
              onClick={handleBack}
              className="group flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/80 hover:bg-white/20 transition-all duration-300"
            >
              <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5m0 0l5-5m-5 5h12" />
              </svg>
              Volver
            </button>
            
            <div className="text-center">
              <h1 className="text-2xl md:text-4xl font-bold gradient-text" style={{ fontFamily: "var(--font-playfair)" }}>
                Tus Entradas
              </h1>
              <p className="text-white/40 text-xs md:text-sm mt-1">Arrastra para rotar • Scroll para zoom</p>
            </div>
            
            <div className="w-20 md:w-24"></div>
          </div>
        </div>

        {/* Bottom info panel */}
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-black/50 backdrop-blur-xl border border-white/10 rounded-2xl p-4 md:p-6 pointer-events-auto">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-base md:text-lg font-semibold text-white mb-1">
                    🎸 Kabrones!!! - Ex Mago de Oz
                  </h2>
                  <p className="text-white/50 text-xs md:text-sm">
                    Teatro Universidad de Medellín • Martes, 11 de Marzo 2026 • 8:00 PM
                  </p>
                  <p className="text-white/40 text-xs mt-1">
                    José Andrea • Frank • Carlitos • Salva
                  </p>
                </div>
                <div className="flex gap-2 md:gap-3 flex-wrap">
                  <div className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/30">
                    <span className="w-2 h-2 rounded-full bg-[#d4af37]"></span>
                    <span className="text-[#d4af37] text-xs md:text-sm font-medium">LUNETA CENTRO</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-[#e91e63]/20 border border-[#e91e63]/30">
                    <span className="w-2 h-2 rounded-full bg-[#e91e63]"></span>
                    <span className="text-[#e91e63] text-xs md:text-sm font-medium">Fila H • Asientos 11-12</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-[#00ff88]/20 border border-[#00ff88]/30">
                    <span className="w-2 h-2 rounded-full bg-[#00ff88]"></span>
                    <span className="text-[#00ff88] text-xs md:text-sm font-medium">COP $402.000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative corner elements */}
        <div className="hidden md:block absolute top-4 left-4 w-24 h-24 border-l-2 border-t-2 border-[#d4af37]/30 rounded-tl-3xl"></div>
        <div className="hidden md:block absolute top-4 right-4 w-24 h-24 border-r-2 border-t-2 border-[#e91e63]/30 rounded-tr-3xl"></div>
        <div className="hidden md:block absolute bottom-4 left-4 w-24 h-24 border-l-2 border-b-2 border-[#9c27b0]/30 rounded-bl-3xl"></div>
        <div className="hidden md:block absolute bottom-4 right-4 w-24 h-24 border-r-2 border-b-2 border-[#d4af37]/30 rounded-br-3xl"></div>
      </div>

      {/* Progress indicator */}
      <div className="absolute left-1/2 -translate-x-1/2 flex gap-3 pointer-events-none" style={{ bottom: "140px" }}>
        <div className="w-10 md:w-12 h-1.5 md:h-2 rounded-full bg-white/20"></div>
        <div className="w-10 md:w-12 h-1.5 md:h-2 rounded-full bg-white/20"></div>
        <div className="w-10 md:w-12 h-1.5 md:h-2 rounded-full bg-gradient-to-r from-[#9c27b0] to-[#d4af37]"></div>
      </div>
    </main>
  );
}
