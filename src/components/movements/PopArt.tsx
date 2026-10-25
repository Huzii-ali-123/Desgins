"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { Sparkles, Zap, MessageSquare } from "lucide-react";

interface ActionBurst {
  id: number;
  text: string;
  x: number;
  y: number;
  bg: string;
  color: string;
}

const BURST_WORDS = ["POW!", "WHAM!", "KAPOW!", "BAM!", "BOOM!", "ZAP!"];

export default function PopArt({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [dotSize, setDotSize] = useState(16);
  const [bursts, setBursts] = useState<ActionBurst[]>([
    { id: 1, text: "WHAM!", x: 45, y: 35, bg: "#FFD500", color: "#E60000" },
  ]);

  const triggerBurst = (word?: string) => {
    soundFx.playPopPunch();
    const text = word || BURST_WORDS[Math.floor(Math.random() * BURST_WORDS.length)];
    const colors = [
      { bg: "#FFD500", color: "#E60000" },
      { bg: "#E60000", color: "#FFFFFF" },
      { bg: "#0047FF", color: "#FFD500" },
    ];
    const picked = colors[Math.floor(Math.random() * colors.length)];

    const newBurst: ActionBurst = {
      id: Date.now(),
      text,
      x: 35 + (Math.random() - 0.5) * 30,
      y: 35 + (Math.random() - 0.5) * 30,
      bg: picked.bg,
      color: picked.color,
    };
    setBursts((prev) => [...prev.slice(-4), newBurst]);
  };

  return (
    <div
      className="relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-12 bg-[#FFF8D6] text-black font-pop overflow-hidden select-none border-8 border-black"
      style={{
        backgroundImage: `radial-gradient(#0047FF 22%, transparent 23%)`,
        backgroundSize: `${dotSize}px ${dotSize}px`,
      }}
    >
      {/* Comic Masthead Header */}
      <div className="relative z-10 flex items-center justify-between border-b-4 border-black pb-4 bg-white/90 p-4 -mx-6 sm:-mx-12 -mt-6 sm:-mt-12">
        <div className="flex items-center gap-4">
          <span className="bg-[#E60000] text-white px-4 py-1 text-sm tracking-wider uppercase border-4 border-black shadow-[4px_4px_0_#000] transform -rotate-1">
            08 // POP ART
          </span>
          <span className="text-xs uppercase font-sans font-black tracking-wide text-black hidden sm:inline">
            ROY LICHTENSTEIN // MASS CULTURE MANIFESTO
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-sans font-bold bg-[#FFD500] px-3 py-1 border-2 border-black">
            BENDAY DOTS: {dotSize}PX
          </span>
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="bg-[#0047FF] text-white px-4 py-1.5 text-xs font-bold uppercase border-3 border-black shadow-[3px_3px_0_#000] active:translate-x-0.5 active:translate-y-0.5"
            >
              SPECS
            </button>
          )}
        </div>
      </div>

      {/* Main Comic Panel */}
      <div className="relative z-10 my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-6">
          {/* Comic Speech Bubble */}
          <div className="relative bg-white border-4 border-black p-6 shadow-[8px_8px_0_#000] max-w-md">
            <div className="absolute -bottom-6 left-12 w-0 h-0 border-t-[24px] border-t-black border-r-[20px] border-r-transparent pointer-events-none" />
            <div className="absolute -bottom-4 left-13 w-0 h-0 border-t-[20px] border-t-white border-r-[16px] border-r-transparent pointer-events-none" />
            <p className="text-2xl sm:text-3xl font-black uppercase leading-tight text-black">
              &ldquo;I DONT CARE! I&apos;D RATHER SINK — THAN CALL BRAD FOR HELP!&rdquo;
            </p>
          </div>

          <div className="space-y-3 pt-4">
            <h1 className="text-6xl sm:text-8xl font-black uppercase tracking-tight leading-none text-[#E60000] drop-shadow-[6px_6px_0_#000]">
              POW!
            </h1>
            <p className="font-sans text-sm font-bold text-black/80 max-w-md leading-relaxed bg-white/80 p-3 border-2 border-black">
              Elevating mass mechanical printing to fine art. Benday halftone dots, primary cadmiums, razor-sharp 4px comic contour inking, and narrative explosion.
            </p>
          </div>

          {/* Halftone Density Slider */}
          <div className="bg-white border-4 border-black p-4 max-w-md shadow-[6px_6px_0_#000] space-y-2">
            <div className="flex justify-between text-xs font-sans font-black">
              <span>BENDAY HALFTONE GRID SCALE</span>
              <span className="text-[#0047FF]">{dotSize}PX REPEAT</span>
            </div>
            <input
              type="range"
              min="8"
              max="32"
              value={dotSize}
              onChange={(e) => {
                setDotSize(Number(e.target.value));
                soundFx.playPopPunch();
              }}
              aria-label="Benday Halftone Grid Scale Slider"
              className="w-full accent-[#E60000] h-2 bg-black/10 cursor-pointer"
            />
          </div>
        </div>

        {/* Interactive Lichtenstein Action Soundboard Panel */}
        <div className="lg:col-span-6 bg-[#FFD500] border-4 border-black p-6 shadow-[12px_12px_0_#000] space-y-6 relative overflow-hidden">
          <div className="flex items-center justify-between border-b-4 border-black pb-3">
            <span className="text-sm font-black uppercase text-black flex items-center gap-2">
              <Zap className="w-4 h-4 fill-black" /> ACTION SOUNDBOARD
            </span>
            <span className="text-xs font-sans font-bold bg-white px-2 py-0.5 border-2 border-black">
              COMIC IMPACT
            </span>
          </div>

          {/* Explosion Arena */}
          <div
            onClick={() => triggerBurst()}
            className="relative h-48 bg-white border-4 border-black flex items-center justify-center cursor-pointer overflow-hidden shadow-inner"
            style={{
              backgroundImage: "radial-gradient(#E60000 24%, transparent 25%)",
              backgroundSize: "12px 12px",
            }}
          >
            <div className="text-center space-y-1 opacity-30 pointer-events-none">
              <div className="text-3xl font-black">CLICK FOR BURST</div>
              <div className="font-sans text-xs font-bold uppercase">Or tap any button below</div>
            </div>

            {/* Dynamic Comic Bursts */}
            <AnimatePresence>
              {bursts.map((b) => (
                <motion.div
                  key={b.id}
                  initial={{ scale: 0, rotate: -25 }}
                  animate={{ scale: 1.2, rotate: (Math.random() - 0.5) * 20 }}
                  exit={{ scale: 0.2, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 18 }}
                  style={{
                    position: "absolute",
                    left: `${b.x}%`,
                    top: `${b.y}%`,
                    transform: "translate(-50%, -50%)",
                    backgroundColor: b.bg,
                    color: b.color,
                  }}
                  className="px-6 py-3 border-4 border-black shadow-[6px_6px_0_#000] text-3xl sm:text-4xl font-black uppercase tracking-wider"
                >
                  {b.text}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Action Callout Trigger Grid */}
          <div className="grid grid-cols-3 gap-2">
            {BURST_WORDS.map((word) => (
              <button
                key={word}
                onClick={() => triggerBurst(word)}
                className="py-2 px-3 bg-white hover:bg-[#E60000] hover:text-white text-black border-3 border-black font-black text-sm uppercase shadow-[3px_3px_0_#000] active:translate-x-0.5 active:translate-y-0.5 transition-colors"
              >
                {word}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Specs */}
      <div className="relative z-10 border-t-4 border-black pt-4 bg-white/90 p-4 -mx-6 sm:-mx-12 -mb-6 sm:-mb-12 flex flex-wrap items-center justify-between gap-4 text-xs font-sans font-bold">
        <div className="flex items-center gap-4">
          <span>PALETTE: #E60000 / #FFD500 / #0047FF</span>
          <span>BORDER: 4PX SOLID BLACK</span>
          <span>DOT PATTERN: CSS RADIAL REPEATING</span>
        </div>
        <span>PRINT: COMMERCIAL 4-COLOR OFFSET</span>
      </div>
    </div>
  );
}
