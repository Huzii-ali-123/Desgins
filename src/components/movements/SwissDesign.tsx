"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { Grid, Eye, AlignLeft, Layers } from "lucide-react";

export default function SwissDesign({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [showGridOverlay, setShowGridOverlay] = useState(true);
  const [layoutVariant, setLayoutVariant] = useState<0 | 1>(0);

  const toggleGrid = () => {
    soundFx.playSwissClick();
    setShowGridOverlay(!showGridOverlay);
  };

  const switchVariant = () => {
    soundFx.playSwissClick();
    setLayoutVariant((prev) => (prev === 0 ? 1 : 0));
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-14 bg-[#FFFFFF] text-[#000000] font-swiss selection:bg-[#FF0000] selection:text-[#FFFFFF] overflow-hidden select-none">
      {/* Interactive 12-Column Mathematical Grid Overlay */}
      {showGridOverlay && (
        <div className="absolute inset-0 pointer-events-none px-6 sm:px-14 grid grid-cols-12 gap-4 sm:gap-6 z-0">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="h-full border-r border-[#FF0000]/15 bg-[#FF0000]/[0.02] flex flex-col justify-between py-4"
            >
              <span className="text-[9px] font-mono text-[#FF0000]/50">{i + 1}</span>
              <span className="text-[9px] font-mono text-[#FF0000]/30">{i + 1}</span>
            </div>
          ))}
        </div>
      )}

      {/* Swiss Header Bar */}
      <div className="relative z-10 border-b-2 border-black pb-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="px-3 py-1 bg-[#FF0000] text-white text-xs font-bold uppercase tracking-tight">
            14 // SWISS DESIGN
          </span>
          <span className="text-xs font-bold tracking-tight text-black hidden sm:inline">
            INTERNATIONALE TYPOGRAFIE // ZÜRICH 1957
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleGrid}
            className={`px-3 py-1 text-xs font-bold uppercase border border-black flex items-center gap-1.5 transition-colors ${
              showGridOverlay ? "bg-[#FF0000] text-white border-[#FF0000]" : "bg-white text-black"
            }`}
          >
            <Grid className="w-3.5 h-3.5" /> GRID {showGridOverlay ? "ON" : "OFF"}
          </button>
          <button
            onClick={switchVariant}
            className="px-3 py-1 text-xs font-bold uppercase bg-black text-white hover:bg-[#FF0000] transition-colors"
          >
            SWITCH RATIO
          </button>
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="px-3 py-1 text-xs font-bold uppercase border border-black hover:bg-black hover:text-white transition-colors"
            >
              SPECS
            </button>
          )}
        </div>
      </div>

      {/* Main Asymmetric Grid Layout */}
      <div className="relative z-10 my-auto py-10">
        {layoutVariant === 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 4 Columns: Typographic Weight & Red Block */}
            <div className="lg:col-span-4 space-y-6">
              <div className="w-16 h-16 bg-[#FF0000]" />
              <div className="space-y-1">
                <span className="text-xs font-mono text-black/60 uppercase">
                  MODULARE RASTER
                </span>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tighter uppercase leading-none">
                  Ordnung &amp; Form
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-black/80 font-normal">
                Visual communication freed from arbitrary emotion. Universal clarity through strict mathematical division, asymmetric equilibrium, and objective typographic hierarchy.
              </p>
            </div>

            {/* Right 8 Columns: Monumental Helvetica Title & Metric Table */}
            <div className="lg:col-span-8 space-y-8">
              <h1 className="text-6xl sm:text-8xl md:text-9xl font-black tracking-[-0.06em] leading-[0.88] text-black uppercase">
                Neue <br />
                <span className="text-[#FF0000]">Grafik.</span>
              </h1>

              {/* Data Table aligned strictly to grid */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t-2 border-black">
                <div>
                  <div className="text-[10px] font-mono text-black/50 uppercase">TYPEFACE</div>
                  <div className="text-sm font-bold">AKZIDENZ / HELVETICA</div>
                </div>
                <div>
                  <div className="text-[10px] font-mono text-black/50 uppercase">ALIGNMENT</div>
                  <div className="text-sm font-bold">FLUSH-LEFT RAG-RIGHT</div>
                </div>
                <div>
                  <div className="text-[10px] font-mono text-black/50 uppercase">GRID RATIO</div>
                  <div className="text-sm font-bold">1:√2 DIN NORMS</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Alternative Swiss Poster Layout Variant */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="text-xs font-mono text-[#FF0000] uppercase font-bold">
                ASSEMBLY VARIANT B // DIN 476
              </div>
              <h1 className="text-6xl sm:text-8xl md:text-9xl font-black tracking-[-0.05em] uppercase text-black leading-none">
                Raster <br />
                Systeme
              </h1>
              <p className="text-base text-black/70 max-w-xl">
                The grid makes it easier to solve the problem of visual presentation in two and three dimensions. Josef Müller-Brockmann, 1981.
              </p>
            </div>
            <div className="lg:col-span-4 bg-black text-white p-8 space-y-4">
              <div className="text-xs font-mono text-[#FF0000]">ZÜRICH MANIFESTO</div>
              <p className="text-sm leading-relaxed font-medium">
                The design is determined by the content itself, not by decorative impulses. Every rule serves comprehension.
              </p>
              <div className="w-12 h-1 bg-[#FF0000]" />
            </div>
          </div>
        )}
      </div>

      {/* Swiss Bottom Colophon */}
      <div className="relative z-10 border-t-2 border-black pt-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-black/60">
        <div className="flex items-center gap-6">
          <span>COLUMNS: 12-UNIT MODULAR</span>
          <span>PALETTE: #FF0000 / #000000 / #FFFFFF</span>
        </div>
        <span>SWISS STYLE // JOSEF MÜLLER-BROCKMANN</span>
      </div>
    </div>
  );
}
