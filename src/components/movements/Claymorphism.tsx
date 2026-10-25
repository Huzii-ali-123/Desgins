"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { Heart, Sparkles, Smile, Coffee, ThumbsUp } from "lucide-react";

export default function Claymorphism({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [selectedClay, setSelectedClay] = useState<"lavender" | "peach" | "mint">("lavender");
  const [squishCount, setSquishCount] = useState(0);

  const CLAY_THEMES = {
    lavender: {
      bg: "#EDE9FE",
      card: "#DDD6FE",
      text: "#4C1D95",
      accent: "#8B5CF6",
      shadowDark: "#b8b0e6",
      shadowLight: "#ffffff",
    },
    peach: {
      bg: "#FFF1F2",
      card: "#FECDD3",
      text: "#881337",
      accent: "#F43F5E",
      shadowDark: "#e5b4ba",
      shadowLight: "#ffffff",
    },
    mint: {
      bg: "#ECFDF5",
      card: "#A7F3D0",
      text: "#064E3B",
      accent: "#10B981",
      shadowDark: "#91dac0",
      shadowLight: "#ffffff",
    },
  };

  const current = CLAY_THEMES[selectedClay];

  const handleSquish = () => {
    soundFx.playClaySquish();
    setSquishCount((prev) => prev + 1);
  };

  const handleClayTheme = (theme: "lavender" | "peach" | "mint") => {
    soundFx.playClaySquish();
    setSelectedClay(theme);
  };

  return (
    <div
      className="relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-12 transition-colors duration-500 font-sans select-none"
      style={{ backgroundColor: current.bg, color: current.text }}
    >
      {/* Top Header */}
      <div className="flex items-center justify-between pb-6">
        <div className="flex items-center gap-4">
          <span
            className="px-4 py-2 rounded-2xl text-xs font-bold uppercase tracking-wider"
            style={{
              backgroundColor: current.card,
              boxShadow: `4px 4px 8px ${current.shadowDark}, -4px -4px 8px ${current.shadowLight}`,
            }}
          >
            10 // CLAYMORPHISM
          </span>
          <span className="text-xs font-bold opacity-75 hidden sm:inline">
            INFLATED 3D // PILLOWY TACTILE DEPTH
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex gap-2 p-1.5 rounded-2xl" style={{ backgroundColor: current.card }}>
            {(["lavender", "peach", "mint"] as const).map((theme) => (
              <button
                key={theme}
                onClick={() => handleClayTheme(theme)}
                className={`w-6 h-6 rounded-full transition-transform active:scale-90 ${
                  selectedClay === theme ? "scale-110 ring-2 ring-current" : "opacity-60"
                }`}
                style={{
                  backgroundColor:
                    theme === "lavender" ? "#DDD6FE" : theme === "peach" ? "#FECDD3" : "#A7F3D0",
                  boxShadow: `2px 2px 4px ${current.shadowDark}, -2px -2px 4px ${current.shadowLight}`,
                }}
              />
            ))}
          </div>
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="px-4 py-2 rounded-2xl text-xs font-bold uppercase transition-transform active:scale-95"
              style={{
                backgroundColor: current.card,
                boxShadow: `4px 4px 8px ${current.shadowDark}, -4px -4px 8px ${current.shadowLight}`,
              }}
            >
              SPECS
            </button>
          )}
        </div>
      </div>

      {/* Main Content: Pillowy Clay Layout */}
      <div className="my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold uppercase"
            style={{
              backgroundColor: current.card,
              boxShadow: `inset 2px 2px 4px ${current.shadowLight}, inset -2px -2px 4px rgba(0,0,0,0.06)`,
            }}
          >
            <Sparkles className="w-3.5 h-3.5" /> SOFT DIGI-PLASTIC
          </div>

          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-tight">
            Chubby &amp; <br />
            <span>Tactile.</span>
          </h1>

          <p className="text-base font-medium opacity-80 max-w-md leading-relaxed">
            Friendly, touch-friendly, inflated digital plasticine. Crafted using dual outer drop-shadows combined with soft inner bevel lighting for an irresistibly squeezable 3D physical feel.
          </p>

          <div className="flex items-center gap-4 text-xs font-bold">
            <span
              className="px-4 py-2 rounded-2xl"
              style={{
                backgroundColor: current.card,
                boxShadow: `inset 3px 3px 6px ${current.shadowDark}, inset -3px -3px 6px ${current.shadowLight}`,
              }}
            >
              TOTAL SQUISHES: {squishCount}
            </span>
          </div>
        </div>

        {/* Interactive Squishy Clay Dashboard */}
        <div
          className="lg:col-span-6 p-8 rounded-[40px] space-y-8"
          style={{
            backgroundColor: current.card,
            boxShadow: `16px 16px 32px ${current.shadowDark}, -16px -16px 32px ${current.shadowLight}, inset 4px 4px 8px rgba(255,255,255,0.7), inset -4px -4px 8px rgba(0,0,0,0.08)`,
          }}
        >
          <div className="flex items-center justify-between pb-4 border-b border-black/5">
            <span className="text-xs font-bold uppercase tracking-widest">
              PHYSICAL CLAY MATRIX
            </span>
            <span className="text-xs font-mono opacity-60">SPRING: 450</span>
          </div>

          {/* Interactive Bouncy Clay Buttons */}
          <div className="grid grid-cols-3 gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              onClick={handleSquish}
              className="p-6 rounded-3xl flex flex-col items-center justify-center gap-2 font-bold text-xs"
              style={{
                backgroundColor: current.bg,
                boxShadow: `8px 8px 16px ${current.shadowDark}, -8px -8px 16px ${current.shadowLight}, inset 2px 2px 4px #ffffff, inset -2px -2px 4px rgba(0,0,0,0.1)`,
              }}
            >
              <Heart className="w-6 h-6 text-red-400 fill-current" />
              <span>LOVE</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              onClick={handleSquish}
              className="p-6 rounded-3xl flex flex-col items-center justify-center gap-2 font-bold text-xs"
              style={{
                backgroundColor: current.bg,
                boxShadow: `8px 8px 16px ${current.shadowDark}, -8px -8px 16px ${current.shadowLight}, inset 2px 2px 4px #ffffff, inset -2px -2px 4px rgba(0,0,0,0.1)`,
              }}
            >
              <Coffee className="w-6 h-6 text-amber-600" />
              <span>BREW</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              onClick={handleSquish}
              className="p-6 rounded-3xl flex flex-col items-center justify-center gap-2 font-bold text-xs"
              style={{
                backgroundColor: current.bg,
                boxShadow: `8px 8px 16px ${current.shadowDark}, -8px -8px 16px ${current.shadowLight}, inset 2px 2px 4px #ffffff, inset -2px -2px 4px rgba(0,0,0,0.1)`,
              }}
            >
              <Smile className="w-6 h-6 text-yellow-500 fill-current" />
              <span>HAPPY</span>
            </motion.button>
          </div>

          {/* Squeezable Master Bar */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleSquish}
            className="p-5 rounded-3xl cursor-pointer flex items-center justify-between font-bold text-sm"
            style={{
              backgroundColor: current.accent,
              color: "#FFFFFF",
              boxShadow: `8px 8px 16px ${current.shadowDark}, -8px -8px 16px ${current.shadowLight}, inset 3px 3px 6px rgba(255,255,255,0.6), inset -3px -3px 6px rgba(0,0,0,0.2)`,
            }}
          >
            <div className="flex items-center gap-3">
              <ThumbsUp className="w-5 h-5 fill-white" />
              <span>SQUEEZE PILLOWY SURFACE</span>
            </div>
            <span className="text-xs font-mono opacity-80">BOING!</span>
          </motion.div>
        </div>
      </div>

      {/* Footer Specs */}
      <div className="pt-6 border-t border-black/5 flex flex-wrap items-center justify-between gap-4 text-xs font-medium opacity-75">
        <div className="flex items-center gap-6">
          <span>RADIUS: 32PX / 40PX</span>
          <span>SHADOWS: DUAL OUTER + DUAL INSET</span>
        </div>
        <span>LIGHTING: SOFT 45° DIFFUSE</span>
      </div>
    </div>
  );
}
