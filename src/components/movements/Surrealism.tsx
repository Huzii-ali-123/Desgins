"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { Eye, Moon, Sparkles, Wand2 } from "lucide-react";

export default function Surrealism({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [warpLevel, setWarpLevel] = useState(25);
  const [eyePos, setEyePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Smooth Eye Gaze Tracker following mouse position
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) / (rect.width / 2);
    const deltaY = (e.clientY - centerY) / (rect.height / 2);
    setEyePos({ x: Math.max(-12, Math.min(12, deltaX * 12)), y: Math.max(-12, Math.min(12, deltaY * 12)) });
  };

  const handleWarpSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    setWarpLevel(Number(e.target.value));
    soundFx.playSurrealWarp();
  };

  const triggerDreamShift = () => {
    soundFx.playSurrealWarp();
    setWarpLevel((prev) => (prev > 30 ? 10 : 45));
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-14 bg-[#0E1524] text-[#E9D8A6] font-serif overflow-hidden select-none"
    >
      {/* Dream Sky Background: Ethereal clouds & celestial aura */}
      <div className="absolute top-10 right-16 w-72 h-72 rounded-full bg-[#4EA8DE]/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-[#D4A373]/15 blur-3xl pointer-events-none" />

      {/* Surreal Top Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#E9D8A6]/20 pb-4">
        <div className="flex items-center gap-4">
          <span className="px-3 py-1 rounded-full bg-[#E9D8A6]/10 text-[#E9D8A6] text-xs font-mono uppercase tracking-widest border border-[#E9D8A6]/30">
            15 // SURREALISM
          </span>
          <span className="text-xs italic text-[#4EA8DE] hidden sm:inline">
            Ceci n&apos;est pas une interface // 1924 Dream Logic
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={triggerDreamShift}
            className="px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#4EA8DE]/20 text-[#4EA8DE] border border-[#4EA8DE]/40 hover:bg-[#4EA8DE] hover:text-black transition-colors flex items-center gap-1"
          >
            <Wand2 className="w-3.5 h-3.5" /> SHIFT REALITY
          </button>
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="px-3 py-1 rounded-full text-xs font-mono uppercase border border-[#E9D8A6]/30 hover:border-[#E9D8A6] transition-colors"
            >
              SPECS
            </button>
          )}
        </div>
      </div>

      {/* Main Surrealism Landscape */}
      <div className="relative z-10 my-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#D4A373] tracking-widest uppercase">
            <Moon className="w-4 h-4" /> SUB-CONSCIOUS MANIFEST
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-normal italic tracking-tight leading-none text-white">
            Melting <br />
            <span className="text-[#E9D8A6] not-italic font-bold">Logic.</span>
          </h1>

          <p className="font-sans text-sm sm:text-base text-white/70 max-w-md leading-relaxed font-light">
            Defying Euclidean gravity and conscious waking rules. The eye observes you; temporal clocks liquefy across borders; illogical forms suspend in twilight ether.
          </p>

          {/* Reality Warp Distortion Slider */}
          <div className="p-4 rounded-2xl bg-white/[0.04] border border-[#E9D8A6]/20 max-w-md space-y-2">
            <div className="flex justify-between text-xs font-mono text-[#E9D8A6]">
              <span>WARP COEFFICIENT</span>
              <span>{warpLevel}° PERSPECTIVE</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              value={warpLevel}
              onChange={handleWarpSlider}
              aria-label="Warp Coefficient Slider"
              className="w-full accent-[#4EA8DE] h-1.5 bg-white/10 rounded-full cursor-pointer"
            />
          </div>
        </div>

        {/* Interactive Melting Clock & Gaze Tracker */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center p-6 relative">
          {/* Floating Melting Surreal Card */}
          <motion.div
            animate={{
              borderRadius: [
                "54% 46% 38% 62% / 49% 70% 30% 51%",
                "40% 60% 50% 50% / 60% 40% 60% 40%",
                "54% 46% 38% 62% / 49% 70% 30% 51%",
              ],
            }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            style={{
              transform: `perspective(600px) rotateX(${warpLevel * 0.4}deg) rotateY(${-warpLevel * 0.3}deg)`,
            }}
            className="w-72 h-80 sm:w-84 sm:h-96 bg-gradient-to-br from-[#D4A373] via-[#E9D8A6] to-[#4EA8DE] p-8 flex flex-col justify-between items-center text-black shadow-[0_25px_50px_rgba(0,0,0,0.6)] relative cursor-pointer"
            onClick={triggerDreamShift}
          >
            <div className="text-[10px] font-mono uppercase tracking-widest text-black/70 pt-2">
              THE PERSISTENCE OF TIME
            </div>

            {/* Interactive Eye Tracking Mouse */}
            <div className="relative w-36 h-24 rounded-[50%] bg-white border-2 border-black flex items-center justify-center overflow-hidden shadow-inner">
              {/* Pupil / Iris */}
              <motion.div
                animate={{ x: eyePos.x, y: eyePos.y }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className="w-14 h-14 rounded-full bg-[#1D2A44] border-2 border-[#4EA8DE] flex items-center justify-center relative"
              >
                <div className="w-6 h-6 rounded-full bg-black" />
                <div className="absolute top-2 left-2 w-3 h-3 rounded-full bg-white opacity-80" />
              </motion.div>
            </div>

            <div className="text-center space-y-1 pb-2">
              <div className="text-xs font-mono font-bold tracking-tight">
                GAZE TRACKS YOUR CURSOR
              </div>
              <div className="text-[9px] font-mono text-black/60">
                [CLICK SLAB TO RE-DISTORT]
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer Specs */}
      <div className="relative z-10 border-t border-[#E9D8A6]/20 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#E9D8A6]/50">
        <div className="flex items-center gap-6">
          <span>LOGIC: NON-EUCLIDEAN</span>
          <span>PERSPECTIVE: ROTATEX({warpLevel}DEG)</span>
        </div>
        <span>PARADOX: RENÉ MAGRITTE // SALVADOR DALÍ</span>
      </div>
    </div>
  );
}
