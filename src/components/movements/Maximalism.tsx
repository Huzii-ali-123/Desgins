"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { Sparkles, Zap, Flame, Bomb, AlertCircle } from "lucide-react";

interface Sticker {
  id: number;
  x: number;
  y: number;
  rotation: number;
  text: string;
  bg: string;
  color: string;
  iconType: "zap" | "flame" | "sparkles" | "bomb";
}

const STICKER_PRESETS = [
  { text: "MORE IS MORE!!", bg: "#FF007A", color: "#FFE600", iconType: "zap" as const },
  { text: "DO NOT TOUCH!", bg: "#00F0FF", color: "#000000", iconType: "bomb" as const },
  { text: "100% SENSORY OVERLOAD", bg: "#FFE600", color: "#FF007A", iconType: "flame" as const },
  { text: "NO CHILL EVER", bg: "#000000", color: "#00F0FF", iconType: "sparkles" as const },
  { text: "CLASH & BURN ★", bg: "#FF3366", color: "#FFFFFF", iconType: "zap" as const },
  { text: "HYPER ACTIVE", bg: "#7000FF", color: "#FFE600", iconType: "flame" as const },
];

export default function Maximalism({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [stickers, setStickers] = useState<Sticker[]>([
    { id: 1, x: 20, y: 35, rotation: -12, text: "LOUD AS HELL!!", bg: "#FF007A", color: "#FFE600", iconType: "flame" },
    { id: 2, x: 70, y: 25, rotation: 8, text: "OVERLOAD!", bg: "#00F0FF", color: "#000000", iconType: "zap" },
    { id: 3, x: 55, y: 70, rotation: -6, text: "MAXIMUM VELOCITY", bg: "#FFE600", color: "#000000", iconType: "bomb" },
  ]);

  const addSticker = (e?: React.MouseEvent) => {
    soundFx.playMaximalAirhorn();
    const preset = STICKER_PRESETS[Math.floor(Math.random() * STICKER_PRESETS.length)];
    
    // Generate position
    let x = 30 + Math.random() * 45;
    let y = 30 + Math.random() * 45;
    if (e && e.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect();
      x = ((e.clientX - rect.left) / rect.width) * 100;
      y = ((e.clientY - rect.top) / rect.height) * 100;
    }

    const newSticker: Sticker = {
      id: Date.now(),
      x: Math.max(10, Math.min(85, x)),
      y: Math.max(10, Math.min(85, y)),
      rotation: (Math.random() - 0.5) * 36,
      text: preset.text,
      bg: preset.bg,
      color: preset.color,
      iconType: preset.iconType,
    };
    setStickers((prev) => [...prev.slice(-14), newSticker]);
  };

  const clearStickers = () => {
    soundFx.playMaximalAirhorn();
    setStickers([]);
  };

  return (
    <div
      onClick={(e) => {
        // If clicking background canvas, add sticker
        if ((e.target as HTMLElement).closest("button") || (e.target as HTMLElement).closest("input")) return;
        addSticker(e);
      }}
      className="relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-12 bg-[#FFE600] text-black font-bungee overflow-hidden select-none border-8 border-black cursor-crosshair"
      style={{
        backgroundImage: `
          repeating-linear-gradient(45deg, rgba(0,0,0,0.06) 0px, rgba(0,0,0,0.06) 10px, transparent 10px, transparent 20px),
          radial-gradient(#FF007A 15%, transparent 16%)
        `,
        backgroundSize: "auto, 28px 28px",
      }}
    >
      {/* Marquee Top Banner */}
      <div className="absolute top-0 left-0 right-0 bg-[#FF007A] text-[#FFE600] py-2 border-b-4 border-black overflow-hidden flex whitespace-nowrap z-20 shadow-[0_4px_0_#000]">
        <div className="animate-[marquee_12s_linear_infinite] flex items-center gap-8 text-sm md:text-base tracking-widest font-black uppercase">
          <span>⚡ SENSORY OVERLOAD MODE ENGAGED ⚡</span>
          <span>★ MORE PATTERN! MORE TEXTURE! ★</span>
          <span>⚡ LESS IS A BORE ⚡</span>
          <span>★ CLASH ON PURPOSE ★</span>
          <span>⚡ SENSORY OVERLOAD MODE ENGAGED ⚡</span>
          <span>★ MORE PATTERN! MORE TEXTURE! ★</span>
        </div>
      </div>

      {/* Top Header Controls */}
      <div className="pt-10 flex items-center justify-between z-10 flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <span className="bg-black text-[#FFE600] px-3 py-1 text-sm font-black transform -rotate-3 border-2 border-white shadow-[3px_3px_0_#00F0FF]">
            02 // MAXIMALISM
          </span>
          <span className="bg-[#00F0FF] text-black px-3 py-1 text-xs font-bold transform rotate-2 border-2 border-black shadow-[3px_3px_0_#FF007A]">
            CHAOS ENGINE
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              addSticker();
            }}
            className="bg-[#FF007A] text-white hover:bg-black hover:text-[#FFE600] px-4 py-2 text-xs font-black uppercase border-4 border-black shadow-[4px_4px_0_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center gap-1"
          >
            <Bomb className="w-4 h-4" /> SLAP STICKER
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              clearStickers();
            }}
            className="bg-white text-black hover:bg-red-500 hover:text-white px-3 py-2 text-xs font-black uppercase border-4 border-black shadow-[4px_4px_0_#000] active:translate-x-1 active:translate-y-1 transition-all"
          >
            RESET
          </button>
          {onOpenInspector && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenInspector();
              }}
              className="bg-[#00F0FF] text-black px-4 py-2 text-xs font-black uppercase border-4 border-black shadow-[4px_4px_0_#000] active:translate-x-1 active:translate-y-1 transition-all"
            >
              SPECS
            </button>
          )}
        </div>
      </div>

      {/* Hero Typography & Clash Posters */}
      <div className="my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-block bg-black text-[#00F0FF] px-4 py-1 text-xs uppercase tracking-widest transform -rotate-1 border-2 border-yellow-300">
            RADICAL SENSORY EXCESS
          </div>

          <h1 className="text-6xl sm:text-7xl md:text-9xl font-black uppercase tracking-tighter leading-none text-black drop-shadow-[6px_6px_0_#FF007A] select-none">
            MORE <br />
            <span className="text-[#FF007A] drop-shadow-[6px_6px_0_#00F0FF] bg-black px-2 inline-block transform -rotate-2">
              IS MORE
            </span>
          </h1>

          <div className="bg-white border-4 border-black p-4 max-w-lg shadow-[8px_8px_0_#000] transform rotate-1 space-y-2">
            <p className="font-sans font-black text-sm uppercase text-black leading-tight">
              Rejecting sterile taste. Every surface is an invitation to layer badges, saturated contrast, neon clashes, and unapologetic noise.
            </p>
            <div className="flex items-center gap-2 text-xs font-black text-[#FF007A]">
              <AlertCircle className="w-4 h-4" />
              <span>CLICK ANYWHERE ON CANVAS TO BOMB STICKERS</span>
            </div>
          </div>
        </div>

        {/* Live Interactive Sticker Wall Preview */}
        <div className="lg:col-span-5 relative min-h-[300px] sm:min-h-[360px] bg-[#00F0FF] border-4 border-black shadow-[12px_12px_0_#000] p-6 flex flex-col justify-between overflow-hidden">
          <div className="flex justify-between items-center border-b-4 border-black pb-2">
            <span className="font-black text-xs tracking-widest uppercase bg-black text-white px-2 py-0.5">
              STICKER DECK // {stickers.length} SLAPPED
            </span>
            <span className="text-xs font-black animate-pulse text-[#FF007A]">
              LIVE IMPACT
            </span>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4">
            <div className="text-center space-y-2 pointer-events-none opacity-40">
              <div className="text-4xl font-black">COLLISION ZONE</div>
              <div className="font-sans text-xs font-bold uppercase">Click or tap repeatedly</div>
            </div>

            {/* Dynamic Stickers */}
            <AnimatePresence>
              {stickers.map((stk) => (
                <motion.div
                  key={stk.id}
                  initial={{ scale: 2, opacity: 0, rotate: stk.rotation - 30 }}
                  animate={{ scale: 1, opacity: 1, rotate: stk.rotation }}
                  exit={{ scale: 0.2, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 450, damping: 20 }}
                  style={{
                    position: "absolute",
                    left: `${stk.x}%`,
                    top: `${stk.y}%`,
                    transform: "translate(-50%, -50%)",
                    backgroundColor: stk.bg,
                    color: stk.color,
                  }}
                  className="px-3 py-1.5 border-4 border-black shadow-[5px_5px_0_#000] font-black text-xs sm:text-sm whitespace-nowrap flex items-center gap-1.5 z-30 cursor-grab active:cursor-grabbing pointer-events-auto"
                >
                  {stk.iconType === "zap" && <Zap className="w-4 h-4 fill-current" />}
                  {stk.iconType === "flame" && <Flame className="w-4 h-4 fill-current" />}
                  {stk.iconType === "sparkles" && <Sparkles className="w-4 h-4 fill-current" />}
                  {stk.iconType === "bomb" && <Bomb className="w-4 h-4 fill-current" />}
                  <span>{stk.text}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="border-t-4 border-black pt-2 flex justify-between text-xs font-black">
            <span>SOUND FX: AIRHORN ACTIVE</span>
            <span>BLAST FREQ: MAX</span>
          </div>
        </div>
      </div>

      {/* Footer Spec Strip */}
      <div className="border-t-4 border-black pt-3 flex flex-wrap items-center justify-between gap-4 text-xs font-black z-10">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="bg-black text-[#FFE600] px-2 py-0.5">#FFE600 ACID</span>
          <span className="bg-[#FF007A] text-white px-2 py-0.5">#FF007A MAGENTA</span>
          <span className="bg-[#00F0FF] text-black px-2 py-0.5">#00F0FF CYAN</span>
        </div>
        <div className="bg-white border-2 border-black px-3 py-0.5 shadow-[2px_2px_0_#000]">
          STYLE RULE: REJECT RESTRAINT
        </div>
      </div>
    </div>
  );
}
