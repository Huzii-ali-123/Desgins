"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { Eye, Sparkles, Layers, Sliders } from "lucide-react";

export default function Glassmorphism({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [blurAmount, setBlurAmount] = useState(16);
  const [opacityVal, setOpacityVal] = useState(12);
  const [lensPos, setLensPos] = useState({ x: 0, y: 0 });

  const handleBlurSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBlurAmount(Number(e.target.value));
    soundFx.playGlassChime();
  };

  const handleOpacitySlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    setOpacityVal(Number(e.target.value));
    soundFx.playGlassChime();
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-12 bg-[#0A0D14] text-white font-sans overflow-hidden select-none">
      {/* Dynamic Floating Gradient Blobs in Background */}
      <motion.div
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -50, 20, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ repeat: Infinity, duration: 16, ease: "easeInOut" }}
        className="absolute -top-12 -left-12 w-96 h-96 rounded-full bg-gradient-to-tr from-[#7928CA] to-[#FF0080] opacity-60 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{
          x: [0, -60, 40, 0],
          y: [0, 40, -30, 0],
          scale: [1, 1.1, 1.2, 1],
        }}
        transition={{ repeat: Infinity, duration: 18, ease: "easeInOut" }}
        className="absolute top-1/3 -right-20 w-80 h-80 rounded-full bg-gradient-to-br from-[#00DFD8] to-[#007CF0] opacity-50 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{
          x: [0, 30, -40, 0],
          y: [0, -30, 40, 0],
        }}
        transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }}
        className="absolute -bottom-20 left-1/3 w-96 h-96 rounded-full bg-gradient-to-r from-[#FF4D4D] to-[#F9CB28] opacity-40 blur-3xl pointer-events-none"
      />

      {/* Top Bar Frosted Strip */}
      <div className="relative z-10 flex items-center justify-between p-4 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/20 shadow-lg">
        <div className="flex items-center gap-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white tracking-widest uppercase border border-white/30">
            09 // GLASSMORPHISM
          </span>
          <span className="text-xs text-white/70 font-medium hidden sm:inline">
            OPTICAL REFRACTION &amp; FROSTED TRANSLUCENCE
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-white/60">
            BLUR: {blurAmount}PX
          </span>
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="px-3 py-1 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/25 border border-white/20 transition-colors uppercase"
            >
              SPECS
            </button>
          )}
        </div>
      </div>

      {/* Centerpiece: Multi-layered Glass Stacks */}
      <div className="relative z-10 my-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs text-[#00DFD8]">
            <Sparkles className="w-3.5 h-3.5" /> MULTI-PLANAR DEPTH
          </div>

          <h1 className="text-5xl sm:text-7xl font-extralight tracking-tight leading-tight text-white">
            Frosted <br />
            <span className="font-semibold bg-gradient-to-r from-white via-[#00DFD8] to-[#7928CA] bg-clip-text text-transparent">
              Translucence.
            </span>
          </h1>

          <p className="text-base text-white/70 max-w-md font-light leading-relaxed">
            Light diffuses across semi-permeable frosted planes. Ambient chromatic gradients bleed gently through sub-surface scattering and crystalline borders.
          </p>

          {/* Interactive Sliders for Frosted Effect */}
          <div className="p-6 rounded-3xl bg-white/[0.05] border border-white/20 backdrop-blur-md max-w-md space-y-4 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium text-white/80">
                <span>BACKDROP BLUR INTENSITY</span>
                <span className="font-mono text-[#00DFD8]">{blurAmount}px</span>
              </div>
              <input
                type="range"
                min="2"
                max="40"
                value={blurAmount}
                onChange={handleBlurSlider}
                aria-label="Backdrop Blur Intensity Slider"
                className="w-full accent-[#00DFD8] h-1.5 bg-white/20 rounded-lg cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium text-white/80">
                <span>SURFACE MIST OPACITY</span>
                <span className="font-mono text-[#00DFD8]">{opacityVal}%</span>
              </div>
              <input
                type="range"
                min="4"
                max="35"
                value={opacityVal}
                onChange={handleOpacitySlider}
                aria-label="Surface Mist Opacity Slider"
                className="w-full accent-[#00DFD8] h-1.5 bg-white/20 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Interactive Draggable Frosted Glass Lens */}
        <div className="lg:col-span-6 relative min-h-[360px] sm:min-h-[420px] rounded-3xl p-8 flex items-center justify-center overflow-hidden border border-white/10 bg-white/[0.02]">
          {/* Underlying Colorful Graphic Elements to be Refracted */}
          <div className="absolute inset-0 flex items-center justify-around pointer-events-none p-6">
            <div className="w-32 h-32 rounded-2xl bg-gradient-to-tr from-[#FF0080] to-[#7928CA] rotate-12 shadow-2xl" />
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#00DFD8] to-[#007CF0] -rotate-6 shadow-2xl" />
            <div className="w-36 h-20 rounded-3xl bg-gradient-to-r from-[#F9CB28] to-[#FF4D4D] rotate-45 shadow-2xl" />
          </div>

          {/* Interactive Floating Glass Slab */}
          <motion.div
            drag
            dragConstraints={{ left: -80, right: 80, top: -60, bottom: 60 }}
            whileHover={{ scale: 1.04 }}
            whileDrag={{ scale: 1.08 }}
            onDragStart={() => soundFx.playGlassChime()}
            style={{
              backdropFilter: `blur(${blurAmount}px)`,
              WebkitBackdropFilter: `blur(${blurAmount}px)`,
              backgroundColor: `rgba(255, 255, 255, ${opacityVal / 100})`,
            }}
            className="relative z-20 cursor-grab active:cursor-grabbing p-8 rounded-3xl border border-white/30 shadow-[0_16px_48px_rgba(0,0,0,0.5)] max-w-sm space-y-4"
          >
            <div className="flex items-center justify-between text-xs text-white/80 pb-2 border-b border-white/20">
              <span className="font-semibold flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#00DFD8]" /> PRISM DISK
              </span>
              <span className="text-[10px] font-mono text-white/50">DRAG ME</span>
            </div>

            <h3 className="text-2xl font-light text-white">
              Liquid Optical <br />
              <span className="font-semibold">Substrate</span>
            </h3>

            <p className="text-xs text-white/70 leading-relaxed">
              Notice how the background shapes dissolve into silky, frosted color fields directly beneath this slab.
            </p>

            <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-white/50">
              <span>INDEX: 1.520</span>
              <span className="text-[#00DFD8]">FROSTED READY</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer Specs */}
      <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-white/50">
        <div className="flex items-center gap-6">
          <span>BACKDROP-FILTER: BLUR({blurAmount}PX)</span>
          <span>BORDER: 1PX SOLID RGBA(255,255,255,0.2)</span>
        </div>
        <span>SHADOW: 0 8PX 32PX RGBA(0,0,0,0.37)</span>
      </div>
    </div>
  );
}
