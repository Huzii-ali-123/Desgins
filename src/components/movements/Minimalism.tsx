"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";

interface MovementProps {
  onOpenInspector?: () => void;
}

export default function Minimalism({ onOpenInspector }: MovementProps) {
  const [balance, setBalance] = useState(50);
  const [activeTab, setActiveTab] = useState<0 | 1 | 2>(0);

  const handleSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBalance(Number(e.target.value));
    soundFx.playMinimalTick();
  };

  const handleTabChange = (index: 0 | 1 | 2) => {
    setActiveTab(index);
    soundFx.playMinimalTick();
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-between p-8 md:p-16 bg-[#FFFFFF] text-[#111111] font-sans selection:bg-[#111111] selection:text-[#FFFFFF] transition-colors duration-500">
      {/* Top Bar: Subdued coordinates & specimen */}
      <div className="flex items-center justify-between border-b border-black/[0.06] pb-6">
        <div className="flex items-center gap-6">
          <span className="text-xs font-mono tracking-widest text-black/40 uppercase">
            01 / MOVEMENT
          </span>
          <span className="text-xs font-medium tracking-tight text-black/80">
            MINIMALISM
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden md:inline text-xs text-black/30 font-mono">
            AXIOM: ESSENCE OVER ACCUMULATION
          </span>
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="text-xs uppercase tracking-widest text-black/60 hover:text-black transition-opacity px-3 py-1 bg-black/[0.03] hover:bg-black/[0.08]"
            >
              Specs
            </button>
          )}
        </div>
      </div>

      {/* Centerpiece: Extreme negative space & pure typography */}
      <div className="my-auto py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-8">
          <p className="text-xs tracking-[0.25em] text-black/40 uppercase font-mono">
            Reduction // 1960 — Present
          </p>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-light tracking-[-0.05em] leading-[0.95] text-black">
            Less, but <br />
            <span className="font-normal italic">better.</span>
          </h1>
          <p className="text-base sm:text-lg text-black/50 max-w-lg font-normal leading-relaxed tracking-tight">
            Subtract the superfluous until what remains is indispensable. Form stripped of ornament, leaving pure structure, light, and silence.
          </p>

          {/* Micro-Interaction Tabs */}
          <div className="flex gap-8 pt-4 border-t border-black/[0.06]">
            {["Purity", "Ratio", "Negative"].map((label, idx) => (
              <button
                key={label}
                onClick={() => handleTabChange(idx as 0 | 1 | 2)}
                className={`text-xs tracking-widest uppercase transition-opacity pb-1 ${
                  activeTab === idx
                    ? "text-black border-b border-black font-medium"
                    : "text-black/30 hover:text-black/60"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Mini-Component: Equilibrium Dial */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-8 bg-[#FBFBFB] border border-black/[0.04]">
          <div className="w-full max-w-xs space-y-8 text-center">
            <div className="flex justify-between items-baseline text-xs font-mono text-black/40">
              <span>EQUILIBRIUM</span>
              <span>{balance}%</span>
            </div>

            {/* Subtle Visual Dial */}
            <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
              <motion.div
                className="absolute inset-0 rounded-full border border-black/[0.08]"
                animate={{ scale: 0.95 + balance * 0.001 }}
                transition={{ ease: "easeOut", duration: 0.2 }}
              />
              <motion.div
                className="w-24 h-24 rounded-full bg-black/[0.03] flex items-center justify-center"
                animate={{ opacity: 0.2 + (balance / 100) * 0.8 }}
              >
                <div
                  className="w-1.5 h-1.5 rounded-full bg-black"
                  style={{
                    transform: `translate(${(balance - 50) * 0.8}px, 0px)`,
                    transition: "transform 0.15s ease-out",
                  }}
                />
              </motion.div>
            </div>

            {/* Zero-noise balance slider */}
            <div className="space-y-2">
              <input
                type="range"
                min="0"
                max="100"
                value={balance}
                onChange={handleSlider}
                aria-label="Equilibrium Balance Slider"
                className="w-full accent-black h-1 bg-black/10 rounded-none cursor-pointer appearance-none"
              />
              <div className="flex justify-between text-[10px] font-mono text-black/30">
                <span>0.00 / VOID</span>
                <span>1.00 / PLENARY</span>
              </div>
            </div>

            <p className="text-[11px] text-black/40 font-mono tracking-tight">
              Drag to modulate geometric opacity & tension.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Design Tokens Specimen */}
      <div className="pt-6 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-black/40">
        <div className="flex items-center gap-6">
          <span>PALETTE: #FFFFFF / #111111</span>
          <span>RADIUS: 0PX</span>
          <span>SHADOWS: NULL</span>
        </div>
        <div>
          <span>SPATIAL RATIO: 80% NEGATIVE SPACE</span>
        </div>
      </div>
    </div>
  );
}
