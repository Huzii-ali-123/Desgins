"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { Shapes, RefreshCw, Palette } from "lucide-react";

export default function VectorArt({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [shapeIndex, setShapeIndex] = useState(0);
  const [colorSchemeIndex, setColorSchemeIndex] = useState(0);
  const [expression, setExpression] = useState<"happy" | "cool" | "surprised">("happy");

  const COLOR_PALETTES = [
    { bg: "#F8F9FA", primary: "#2962FF", secondary: "#FF5722", accent: "#FFD600", text: "#1A202C" },
    { bg: "#FFF4EC", primary: "#FF5722", secondary: "#00B0FF", accent: "#00E676", text: "#2E1A11" },
    { bg: "#F0F4FF", primary: "#6200EA", secondary: "#00E5FF", accent: "#FF1744", text: "#120B2E" },
  ];

  const currentTheme = COLOR_PALETTES[colorSchemeIndex];

  const handleNextShape = () => {
    soundFx.playVectorSnap();
    setShapeIndex((prev) => (prev + 1) % 3);
  };

  const handleCycleColors = () => {
    soundFx.playVectorSnap();
    setColorSchemeIndex((prev) => (prev + 1) % COLOR_PALETTES.length);
  };

  const handleExpression = (exp: "happy" | "cool" | "surprised") => {
    soundFx.playVectorSnap();
    setExpression(exp);
  };

  return (
    <div
      className="relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-12 transition-colors duration-300 font-sans"
      style={{ backgroundColor: currentTheme.bg, color: currentTheme.text }}
    >
      {/* Top Header */}
      <div className="flex items-center justify-between pb-6 border-b-2" style={{ borderColor: `${currentTheme.primary}20` }}>
        <div className="flex items-center gap-4">
          <span
            className="px-3 py-1 rounded-full text-xs font-bold text-white tracking-wider uppercase"
            style={{ backgroundColor: currentTheme.primary }}
          >
            04 // VECTOR ART
          </span>
          <span className="text-xs font-bold tracking-tight opacity-70 hidden sm:inline">
            PURE EUCLIDEAN FLAT PRECISION
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleCycleColors}
            className="px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-transform active:scale-95 text-white"
            style={{ backgroundColor: currentTheme.secondary }}
          >
            <Palette className="w-3.5 h-3.5" /> THEME
          </button>
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="px-3 py-1.5 rounded-full text-xs font-bold border-2 transition-transform active:scale-95"
              style={{ borderColor: currentTheme.primary, color: currentTheme.primary }}
            >
              SPECS
            </button>
          )}
        </div>
      </div>

      {/* Main Vector Content */}
      <div className="my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider text-white"
            style={{ backgroundColor: currentTheme.secondary }}
          >
            <Shapes className="w-3.5 h-3.5" /> RESOLUTION INDEPENDENT
          </div>

          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-tight">
            Razor <br />
            <span style={{ color: currentTheme.primary }}>Coordinates.</span>
          </h1>

          <p className="text-base sm:text-lg opacity-80 max-w-md font-medium leading-relaxed">
            Zero bitmaps, zero gradients, zero shadows. Built entirely from mathematical bezier curves, crisp anchor points, and bold planar color blocks.
          </p>

          {/* Interactive Expression Selector */}
          <div className="space-y-3 pt-2">
            <span className="text-xs font-bold uppercase tracking-wider opacity-60">
              VECTOR EXPRESSION MATRIX
            </span>
            <div className="flex gap-3">
              {(["happy", "cool", "surprised"] as const).map((exp) => (
                <button
                  key={exp}
                  onClick={() => handleExpression(exp)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all active:scale-90 ${
                    expression === exp
                      ? "text-white shadow-md scale-105"
                      : "bg-black/5 opacity-70 hover:opacity-100"
                  }`}
                  style={{
                    backgroundColor: expression === exp ? currentTheme.primary : undefined,
                  }}
                >
                  {exp}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive SVG Composer Canvas */}
        <div
          className="lg:col-span-6 p-8 rounded-3xl flex flex-col items-center justify-center relative shadow-xl"
          style={{ backgroundColor: "#FFFFFF", border: `3px solid ${currentTheme.primary}15` }}
        >
          {/* Dynamic Interactive SVG Mascot / Shape */}
          <div className="w-64 h-64 sm:w-72 sm:h-72 relative flex items-center justify-center">
            <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-sm">
              {/* Outer Background Shape based on shapeIndex */}
              {shapeIndex === 0 && (
                <motion.rect
                  x="20"
                  y="20"
                  width="160"
                  height="160"
                  rx="36"
                  fill={currentTheme.primary}
                  initial={{ scale: 0.8, rotate: -5 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
              )}
              {shapeIndex === 1 && (
                <motion.circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill={currentTheme.primary}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
              )}
              {shapeIndex === 2 && (
                <motion.polygon
                  points="100,15 185,175 15,175"
                  fill={currentTheme.primary}
                  initial={{ scale: 0.8, y: 10 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
              )}

              {/* Belly / Core Accent Plate */}
              <circle cx="100" cy="115" r="48" fill={currentTheme.accent} />

              {/* Mascot Face: Eyes */}
              {expression === "happy" && (
                <>
                  <path d="M75 90 Q85 80 95 90" stroke={currentTheme.text} strokeWidth="5" strokeLinecap="round" fill="none" />
                  <path d="M105 90 Q115 80 125 90" stroke={currentTheme.text} strokeWidth="5" strokeLinecap="round" fill="none" />
                  <path d="M85 115 Q100 135 115 115" stroke={currentTheme.text} strokeWidth="5" strokeLinecap="round" fill="none" />
                </>
              )}
              {expression === "cool" && (
                <>
                  {/* Sunglasses */}
                  <polygon points="70,82 96,82 92,98 74,98" fill={currentTheme.text} />
                  <polygon points="104,82 130,82 126,98 108,98" fill={currentTheme.text} />
                  <line x1="96" y1="87" x2="104" y2="87" stroke={currentTheme.text} strokeWidth="4" />
                  <path d="M88 118 Q100 125 112 118" stroke={currentTheme.text} strokeWidth="5" strokeLinecap="round" fill="none" />
                </>
              )}
              {expression === "surprised" && (
                <>
                  <circle cx="85" cy="85" r="7" fill={currentTheme.text} />
                  <circle cx="115" cy="85" r="7" fill={currentTheme.text} />
                  <circle cx="100" cy="120" r="12" fill={currentTheme.secondary} stroke={currentTheme.text} strokeWidth="4" />
                </>
              )}

              {/* Decorative Geometric Vector Flakes */}
              <circle cx="45" cy="50" r="6" fill={currentTheme.secondary} />
              <polygon points="155,45 165,58 148,62" fill={currentTheme.secondary} />
              <rect x="145" y="145" width="14" height="14" rx="3" fill={currentTheme.accent} />
            </svg>
          </div>

          <div className="w-full flex items-center justify-between pt-6 border-t mt-4" style={{ borderColor: `${currentTheme.primary}20` }}>
            <span className="text-xs font-bold opacity-60">SHAPE: #{shapeIndex + 1}</span>
            <button
              onClick={handleNextShape}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 transition-transform active:scale-95"
              style={{ backgroundColor: currentTheme.primary }}
            >
              <RefreshCw className="w-3.5 h-3.5" /> MORPH GEOMETRY
            </button>
          </div>
        </div>
      </div>

      {/* Footer Specification */}
      <div className="pt-6 border-t-2 flex flex-wrap items-center justify-between gap-4 text-xs font-bold opacity-70" style={{ borderColor: `${currentTheme.primary}20` }}>
        <div className="flex items-center gap-4">
          <span>FORMAT: SVG / XML</span>
          <span>CURVES: CUBIC BEZIER</span>
          <span>RASTERIZATION: NONE</span>
        </div>
        <span>SCALE: INFINITE SCALABLE VECTOR</span>
      </div>
    </div>
  );
}
