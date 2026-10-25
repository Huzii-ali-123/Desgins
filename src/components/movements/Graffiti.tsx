"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { SprayCan, Flame, Sparkles, Eraser } from "lucide-react";

interface SprayParticle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
}

export default function Graffiti({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [sprayColor, setSprayColor] = useState<"#39FF14" | "#FF3300" | "#00F0FF" | "#FFFFFF">("#39FF14");
  const [particles, setParticles] = useState<SprayParticle[]>([
    { id: 1, x: 120, y: 80, color: "#39FF14", size: 28 },
    { id: 2, x: 140, y: 110, color: "#39FF14", size: 36 },
    { id: 3, x: 200, y: 100, color: "#FF3300", size: 32 },
  ]);
  const isSprayingRef = useRef(false);

  const handleSprayMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isSprayingRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newDot: SprayParticle = {
      id: Date.now() + Math.random(),
      x: x + (Math.random() - 0.5) * 16,
      y: y + (Math.random() - 0.5) * 16,
      color: sprayColor,
      size: 16 + Math.random() * 24,
    };
    setParticles((prev) => [...prev.slice(-80), newDot]);
  };

  const startSpray = (e: React.MouseEvent<HTMLDivElement>) => {
    isSprayingRef.current = true;
    soundFx.playGraffitiSpray();
    handleSprayMove(e);
  };

  const stopSpray = () => {
    isSprayingRef.current = false;
  };

  const clearWall = () => {
    soundFx.playGraffitiSpray();
    setParticles([]);
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-14 bg-[#141416] text-[#39FF14] font-graffiti overflow-hidden select-none border-t-8 border-b-8 border-[#39FF14]">
      {/* Raw concrete speckled wall texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: "radial-gradient(#FFFFFF 8%, transparent 9%)",
          backgroundSize: "6px 6px",
        }}
      />

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between border-b-2 border-[#39FF14]/30 pb-4">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 bg-[#39FF14] text-black text-xs font-black uppercase tracking-wider transform -rotate-2">
            18 // GRAFFITI &amp; STREETWEAR
          </span>
          <span className="text-xs uppercase font-sans font-bold text-white/70 hidden sm:inline">
            ALL_CITY // ZERO PERMISSION WALL
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex gap-2">
            {(["#39FF14", "#FF3300", "#00F0FF", "#FFFFFF"] as const).map((col) => (
              <button
                key={col}
                onClick={() => {
                  soundFx.playGraffitiSpray();
                  setSprayColor(col);
                }}
                className={`w-6 h-6 rounded-full border-2 border-black transition-transform ${
                  sprayColor === col ? "scale-125 ring-2 ring-white" : "opacity-60"
                }`}
                style={{ backgroundColor: col }}
              />
            ))}
          </div>
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="px-3 py-1 text-xs border border-[#39FF14] text-[#39FF14] hover:bg-[#39FF14] hover:text-black uppercase transition-colors"
            >
              SPECS
            </button>
          )}
        </div>
      </div>

      {/* Main Street Manifesto & Tagging Canvas */}
      <div className="relative z-10 my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-sans font-black uppercase text-[#FF3300] bg-black/50 px-3 py-1 border border-[#FF3300]">
            <Flame className="w-4 h-4" /> REBEL AEROSOL STENCIL
          </div>

          <h1 className="text-6xl sm:text-7xl md:text-8xl font-black uppercase leading-none text-white tracking-tighter drop-shadow-[4px_4px_0_#FF3300]">
            WILD <br />
            <span className="text-[#39FF14] drop-shadow-[4px_4px_0_#000]">STYLE.</span>
          </h1>

          <p className="font-sans text-sm text-white/80 max-w-md leading-relaxed font-bold">
            Concrete walls transformed by pressurized aerosol canisters. Dripping paint viscosity, oversized wildstyle letters, stencil overspray, and unapologetic street culture.
          </p>

          <div className="flex items-center gap-3">
            <button
              onClick={clearWall}
              className="px-4 py-2 bg-black border-2 border-[#39FF14] text-xs font-sans font-bold uppercase text-[#39FF14] hover:bg-[#39FF14] hover:text-black transition-colors flex items-center gap-1.5"
            >
              <Eraser className="w-3.5 h-3.5" /> BUFF WALL (CLEAR)
            </button>
          </div>
        </div>

        {/* Interactive Spray Paint Concrete Canvas */}
        <div className="lg:col-span-7 relative h-80 sm:h-96 bg-[#1A1A1E] border-4 border-black shadow-[10px_10px_0_#39FF14] p-4 flex flex-col justify-between overflow-hidden cursor-crosshair">
          <div
            onMouseDown={startSpray}
            onMouseUp={stopSpray}
            onMouseLeave={stopSpray}
            onMouseMove={handleSprayMove}
            className="w-full h-full relative overflow-hidden"
          >
            {/* Background Stencil Outline */}
            <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none select-none">
              <span className="text-8xl sm:text-9xl font-black tracking-widest text-white -rotate-6">
                TAG
              </span>
            </div>

            {/* Spray Droplets */}
            {particles.map((p) => (
              <div
                key={p.id}
                style={{
                  position: "absolute",
                  left: p.x,
                  top: p.y,
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color,
                  boxShadow: `0 0 12px ${p.color}`,
                  transform: "translate(-50%, -50%)",
                }}
                className="rounded-full opacity-80 pointer-events-none filter blur-[1px]"
              />
            ))}

            <div className="absolute bottom-2 left-2 text-[10px] font-sans font-bold uppercase text-white/40 pointer-events-none">
              CLICK &amp; DRAG TO SPRAY PAINT
            </div>
          </div>
        </div>
      </div>

      {/* Footer Specs */}
      <div className="relative z-10 border-t-2 border-[#39FF14]/30 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs font-sans font-bold text-white/50">
        <div className="flex items-center gap-4">
          <span>PALETTE: #39FF14 / #FF3300 / #1C1C1F</span>
          <span>TEXTURE: AEROSOL OVERSPRAY</span>
        </div>
        <span>SUBWAY GRAFFITI // WILDSTYLE TAGGING</span>
      </div>
    </div>
  );
}
