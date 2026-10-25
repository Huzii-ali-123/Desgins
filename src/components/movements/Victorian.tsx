"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { Crown, Sparkles, Shield, Award } from "lucide-react";

export default function Victorian({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [stampCount, setStampCount] = useState(1);
  const [stamped, setStamped] = useState(false);
  const [monogram, setMonogram] = useState<"VR" | "AG" | "LX">("VR");

  const handleStamp = () => {
    soundFx.playWaxSealThud();
    setStamped(true);
    setStampCount((prev) => prev + 1);
    setTimeout(() => setStamped(false), 500);
  };

  const cycleMonogram = () => {
    soundFx.playWaxSealThud();
    const list: ("VR" | "AG" | "LX")[] = ["VR", "AG", "LX"];
    const idx = (list.indexOf(monogram) + 1) % list.length;
    setMonogram(list[idx]);
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-14 bg-[#2A060C] text-[#D4AF37] font-victorian select-none border-8 border-[#D4AF37] shadow-[inset_0_0_80px_rgba(0,0,0,0.8)]">
      {/* Ornate Corner Flourishes */}
      <div className="absolute top-3 left-3 w-16 h-16 border-t-2 border-l-2 border-[#D4AF37] pointer-events-none" />
      <div className="absolute top-3 right-3 w-16 h-16 border-t-2 border-r-2 border-[#D4AF37] pointer-events-none" />
      <div className="absolute bottom-3 left-3 w-16 h-16 border-b-2 border-l-2 border-[#D4AF37] pointer-events-none" />
      <div className="absolute bottom-3 right-3 w-16 h-16 border-b-2 border-r-2 border-[#D4AF37] pointer-events-none" />

      {/* Royal Header */}
      <div className="relative z-10 border-b-2 border-[#D4AF37] pb-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="px-3 py-1 bg-[#D4AF37] text-[#2A060C] text-xs font-black uppercase tracking-widest border border-[#D4AF37]">
            17 // VICTORIAN ERA
          </span>
          <span className="text-xs uppercase tracking-widest text-[#D4AF37]/80 hidden sm:inline">
            BY APPOINTMENT // INDUSTRIAL GRANDEUR 1837–1901
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={cycleMonogram}
            className="px-3 py-1 text-xs border border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#2A060C] transition-colors uppercase"
          >
            SEAL: {monogram}
          </button>
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="px-3 py-1 text-xs border border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#2A060C] transition-colors uppercase"
            >
              SPECS
            </button>
          )}
        </div>
      </div>

      {/* Main Victorian Charter Content */}
      <div className="relative z-10 my-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs text-[#D4AF37] tracking-[0.25em] uppercase font-mono">
            <Crown className="w-4 h-4" /> IMPERIAL ROYAL PRIVILEGE
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight leading-none text-white drop-shadow-[0_4px_12px_rgba(212,175,55,0.4)]">
            Gilded <br />
            <span className="text-[#D4AF37]">Velvet.</span>
          </h1>

          <p className="font-sans text-sm sm:text-base text-[#D4AF37]/80 max-w-md leading-relaxed font-light">
            Imperial gravitas. Double-struck gold foil borders, royal burgundy damask textures, engraved calligraphic type, and heavy lacquered wax seals.
          </p>

          <div className="p-4 bg-[#4A0E17]/60 border border-[#D4AF37]/40 max-w-md space-y-2">
            <div className="text-xs font-mono uppercase text-[#D4AF37]">
              LETTERS PATENT № 1888-VR
            </div>
            <p className="font-serif italic text-xs text-white/70">
              Witness ourself at Westminster this fourteenth day of November in the fifty-first year of our reign.
            </p>
          </div>
        </div>

        {/* Interactive Royal Wax Seal Stamper */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center p-6">
          <div className="relative w-80 bg-[#4A0E17] border-4 double border-[#D4AF37] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.9)] text-center space-y-6">
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37]/70">
              OFFICIAL IMPERIAL SEAL
            </div>

            {/* Molten Wax Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              onClick={handleStamp}
              className={`w-36 h-36 mx-auto rounded-full bg-gradient-to-tr from-[#6B1422] to-[#B91C1C] border-4 border-[#D4AF37] shadow-[0_10px_25px_rgba(0,0,0,0.7)] flex flex-col items-center justify-center cursor-pointer transition-transform ${
                stamped ? "ring-4 ring-[#D4AF37]" : ""
              }`}
            >
              <Crown className="w-8 h-8 text-[#D4AF37]" />
              <div className="text-2xl font-black text-[#D4AF37] tracking-widest mt-1">
                {monogram}
              </div>
              <div className="text-[8px] font-mono text-white/80 uppercase">
                {stamped ? "SEALED!" : "PRESS TO STAMP"}
              </div>
            </motion.div>

            <div className="space-y-1 font-mono text-xs text-[#D4AF37]/80">
              <div>STAMPS EXECUTED: {stampCount}</div>
              <div className="text-[10px] opacity-60">[PRESS WAX FOR HEAVY STAMP]</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Specs */}
      <div className="relative z-10 border-t-2 border-[#D4AF37] pt-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#D4AF37]/60">
        <div className="flex items-center gap-6">
          <span>PALETTE: #4A0E17 / #D4AF37</span>
          <span>OUTLINE: 3PX DOUBLE GILDED</span>
        </div>
        <span>ROYAL ENGRAVING // CINZEL DECORATIVE</span>
      </div>
    </div>
  );
}
