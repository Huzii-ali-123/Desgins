"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { Sparkles, Sliders, Waves, Activity } from "lucide-react";

export default function Aurora({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [blurVal, setBlurVal] = useState(80);
  const [orb1, setOrb1] = useState({ x: 30, y: 35 });
  const [orb2, setOrb2] = useState({ x: 70, y: 65 });

  const handleBlurSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBlurVal(Number(e.target.value));
    soundFx.playAuroraSwell();
  };

  const handleDrag = () => {
    soundFx.playAuroraSwell();
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-14 bg-[#030712] text-white font-aurora overflow-hidden select-none">
      {/* Dynamic Animated Mesh Gradient Orbs */}
      <motion.div
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -30, 40, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
        style={{
          position: "absolute",
          left: `${orb1.x}%`,
          top: `${orb1.y}%`,
          filter: `blur(${blurVal}px)`,
        }}
        className="w-96 h-96 rounded-full bg-gradient-to-tr from-[#8B5CF6] to-[#EC4899] opacity-70 pointer-events-none -translate-x-1/2 -translate-y-1/2"
      />
      <motion.div
        animate={{
          x: [0, -40, 30, 0],
          y: [0, 30, -30, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }}
        style={{
          position: "absolute",
          left: `${orb2.x}%`,
          top: `${orb2.y}%`,
          filter: `blur(${blurVal}px)`,
        }}
        className="w-96 h-96 rounded-full bg-gradient-to-br from-[#10B981] to-[#06B6D4] opacity-60 pointer-events-none -translate-x-1/2 -translate-y-1/2"
      />
      <motion.div
        animate={{
          scale: [0.9, 1.1, 0.9],
        }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
        style={{ filter: `blur(${blurVal}px)` }}
        className="absolute top-1/2 left-1/2 w-80 h-80 rounded-full bg-gradient-to-r from-[#F43F5E] to-[#F59E0B] opacity-50 pointer-events-none -translate-x-1/2 -translate-y-1/2"
      />

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between p-3 rounded-full bg-white/[0.05] border border-white/15 backdrop-blur-md">
        <div className="flex items-center gap-3 pl-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-ping" />
          <span className="text-xs uppercase tracking-widest font-semibold text-[#10B981]">
            19 // AURORA MESH
          </span>
        </div>

        <div className="flex items-center gap-3 pr-2">
          <span className="text-xs font-mono text-white/60 hidden sm:inline">
            GAUSSIAN DIFFUSION // 80PX RADIUS
          </span>
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="px-3 py-1 rounded-full text-xs uppercase font-medium bg-white/10 hover:bg-white/20 transition-colors"
            >
              SPECS
            </button>
          )}
        </div>
      </div>

      {/* Centerpiece Content */}
      <div className="relative z-10 my-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs text-[#8B5CF6]">
            <Waves className="w-3.5 h-3.5" /> CONTINUOUS COLOR FLOW
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-light tracking-tight leading-none text-white">
            Ambient <br />
            <span className="font-extrabold bg-gradient-to-r from-[#10B981] via-[#06B6D4] to-[#8B5CF6] bg-clip-text text-transparent">
              Luminescence.
            </span>
          </h1>

          <p className="text-base text-white/75 max-w-md font-light leading-relaxed">
            Multi-color mesh gradients blended continuously via high-radius Gaussian blurs. Dynamic light physics transform raw black screens into radiant celestial stages.
          </p>

          {/* Diffusion Slider */}
          <div className="p-6 rounded-3xl bg-white/[0.04] border border-white/15 backdrop-blur-md max-w-md space-y-2">
            <div className="flex justify-between text-xs font-mono text-white/80">
              <span>GAUSSIAN BLUR DISPERSION</span>
              <span className="text-[#10B981]">{blurVal}PX</span>
            </div>
            <input
              type="range"
              min="20"
              max="120"
              value={blurVal}
              onChange={handleBlurSlider}
              aria-label="Gaussian Blur Dispersion Slider"
              className="w-full accent-[#10B981] h-1.5 bg-white/20 rounded-full cursor-pointer"
            />
          </div>
        </div>

        {/* Interactive Orb Positioning Arena */}
        <div className="lg:col-span-6 relative h-80 sm:h-96 rounded-3xl bg-white/[0.03] border border-white/15 p-6 flex items-center justify-center backdrop-blur-sm overflow-hidden">
          <div className="absolute top-4 left-4 text-xs font-mono text-white/50">
            DRAG ORB CONTROLLERS TO MORPH GRADIENT
          </div>

          {/* Draggable Emitter 1 */}
          <motion.div
            drag
            dragConstraints={{ left: -120, right: 120, top: -80, bottom: 80 }}
            onDrag={handleDrag}
            className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#8B5CF6] to-[#EC4899] border-2 border-white shadow-[0_0_20px_#8B5CF6] cursor-grab active:cursor-grabbing flex items-center justify-center text-[10px] font-mono font-bold"
          >
            VIOLET
          </motion.div>

          {/* Draggable Emitter 2 */}
          <motion.div
            drag
            dragConstraints={{ left: -120, right: 120, top: -80, bottom: 80 }}
            onDrag={handleDrag}
            className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#10B981] to-[#06B6D4] border-2 border-white shadow-[0_0_20px_#10B981] cursor-grab active:cursor-grabbing flex items-center justify-center text-[10px] font-mono font-bold ml-12 -mt-12"
          >
            EMERALD
          </motion.div>
        </div>
      </div>

      {/* Footer Specs */}
      <div className="relative z-10 border-t border-white/10 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-white/50">
        <div className="flex items-center gap-6">
          <span>FILTER: BLUR({blurVal}PX)</span>
          <span>BLEND: SCREEN / COLOR-DODGE</span>
        </div>
        <span>ATMOSPHERIC // AURORA MESH GENERATOR</span>
      </div>
    </div>
  );
}
