"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { Scissors, Layers, Shuffle } from "lucide-react";

interface ClippingItem {
  id: number;
  title: string;
  source: string;
  rotation: number;
  x: number;
  y: number;
  bg: string;
  hasTape: boolean;
}

export default function CollageArt({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [clippings, setClippings] = useState<ClippingItem[]>([
    {
      id: 1,
      title: "DADAIST MANIFESTO",
      source: "ZURICH 1916 // CABARET VOLTAIRE",
      rotation: -3,
      x: 0,
      y: 0,
      bg: "#F4EBD9",
      hasTape: true,
    },
    {
      id: 2,
      title: "HALP! THE GLUE DRIED",
      source: "CUT & ASSEMBLE ARCHIVE",
      rotation: 4,
      x: 20,
      y: -10,
      bg: "#D9383A",
      hasTape: true,
    },
    {
      id: 3,
      title: "NEWSPAPER CLIPPING №88",
      source: "DAILY DISPATCH // TORN CORNER",
      rotation: -6,
      x: -15,
      y: 25,
      bg: "#E8DFCA",
      hasTape: false,
    },
  ]);

  const shuffleLayers = () => {
    soundFx.playPaperRip();
    setClippings((prev) =>
      [...prev].reverse().map((item) => ({
        ...item,
        rotation: (Math.random() - 0.5) * 12,
        x: (Math.random() - 0.5) * 40,
        y: (Math.random() - 0.5) * 30,
      }))
    );
  };

  const toggleTape = (id: number) => {
    soundFx.playPaperRip();
    setClippings((prev) =>
      prev.map((item) => (item.id === id ? { ...item, hasTape: !item.hasTape } : item))
    );
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-12 bg-[#EFE8D8] text-[#1E1E1E] font-serif overflow-hidden select-none">
      {/* Halftone / Newsprint texture background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: "radial-gradient(#000000 15%, transparent 16%)",
          backgroundSize: "8px 8px",
        }}
      />

      {/* Top Bar: Zine Masthead */}
      <div className="relative z-10 flex items-center justify-between border-b-2 border-dashed border-black/30 pb-4">
        <div className="flex items-center gap-3">
          <span className="bg-[#1A1A1A] text-[#EFE8D8] px-3 py-1 text-xs font-mono tracking-widest uppercase transform -rotate-1">
            05 // COLLAGE ART
          </span>
          <span className="text-xs font-mono uppercase tracking-wider text-black/60 hidden sm:inline">
            ZINE ASSEMBLY // CUT &amp; PASTE
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={shuffleLayers}
            className="px-3 py-1 text-xs font-mono uppercase tracking-wider bg-white border-2 border-black shadow-[3px_3px_0_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center gap-1.5"
          >
            <Shuffle className="w-3.5 h-3.5" /> SHUFFLE SCRAPS
          </button>
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="px-3 py-1 text-xs font-mono uppercase tracking-wider bg-[#D9383A] text-white border-2 border-black shadow-[3px_3px_0_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all"
            >
              SPECS
            </button>
          )}
        </div>
      </div>

      {/* Centerpiece: Scraps and Zine Typography */}
      <div className="relative z-10 my-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-block bg-[#D9383A] text-white px-3 py-1 text-xs font-mono tracking-widest uppercase transform rotate-2">
            ANARCHIC REASSEMBLY
          </div>

          <h1 className="text-5xl sm:text-7xl font-black uppercase tracking-tight leading-[0.95] text-black">
            TORN <br />
            <span className="inline-block bg-[#1A1A1A] text-white px-2 transform -rotate-2">
              REALITY.
            </span>
          </h1>

          <p className="text-base font-sans text-black/70 max-w-md leading-relaxed">
            Shattered coherence. Newsprint clippings, offset halftone plates, misregistered risograph inks, and scotch tape bind disparate artifacts into a spontaneous handmade whole.
          </p>

          <div className="p-4 bg-white/70 border-2 border-dashed border-black/40 space-y-1">
            <div className="text-xs font-mono uppercase font-bold text-[#D9383A] flex items-center gap-1.5">
              <Scissors className="w-3.5 h-3.5" /> INTERACTIVE SCRAP CANVAS
            </div>
            <p className="text-xs font-mono text-black/60">
              Drag scraps freely around the canvas. Click a scrap to peel or stick scotch tape.
            </p>
          </div>
        </div>

        {/* Interactive Zine Scrap Layer Canvas */}
        <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[440px] bg-[#E3DAC8] border-2 border-black shadow-[8px_8px_0_rgba(0,0,0,0.2)] p-6 flex items-center justify-center overflow-hidden">
          {/* Background cutting mat grid */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(to right, #000 1px, transparent 1px),
                linear-gradient(to bottom, #000 1px, transparent 1px)
              `,
              backgroundSize: "20px 20px",
            }}
          />

          {/* Draggable Clippings */}
          {clippings.map((clip) => (
            <motion.div
              key={clip.id}
              drag
              dragConstraints={{ left: -100, right: 100, top: -80, bottom: 80 }}
              whileHover={{ scale: 1.03 }}
              whileDrag={{ scale: 1.08, zIndex: 40 }}
              onClick={() => toggleTape(clip.id)}
              animate={{ rotate: clip.rotation, x: clip.x, y: clip.y }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="absolute cursor-grab active:cursor-grabbing p-6 max-w-xs shadow-xl torn-paper border border-black/30"
              style={{
                backgroundColor: clip.bg,
                color: clip.bg === "#D9383A" ? "#FFFFFF" : "#1A1A1A",
              }}
            >
              {/* Scotch Tape Strip */}
              {clip.hasTape && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-20 h-6 scotch-tape -rotate-2 shadow-sm pointer-events-none z-10" />
              )}

              <div className="space-y-3 pointer-events-none">
                <div className="flex items-center justify-between border-b border-current/30 pb-1 text-[10px] font-mono tracking-widest uppercase opacity-75">
                  <span>{clip.source}</span>
                  <Layers className="w-3 h-3" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black tracking-tight leading-tight uppercase">
                  {clip.title}
                </h3>
                <p className="text-xs font-mono leading-snug opacity-80">
                  Cut with scissors. Pressed with rubber cement. The print revolution will not be sanitized.
                </p>
                <div className="pt-2 text-[9px] font-mono uppercase opacity-50">
                  [TAP TO TOGGLE SCOTCH TAPE]
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer Specs */}
      <div className="relative z-10 border-t-2 border-dashed border-black/30 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-black/60">
        <div className="flex items-center gap-4">
          <span>TEXTURE: TORN KRAFT &amp; RISO</span>
          <span>ADHESIVE: TAPE / MASKING</span>
          <span>EDGE: TORN CLIP-PATH</span>
        </div>
        <span>PRINT: DADA / FANZINE PRESS</span>
      </div>
    </div>
  );
}
