"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { Sprout, Feather, Sun, Flower2 } from "lucide-react";

export default function Bohemian({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [activeBotanical, setActiveBotanical] = useState<"eucalyptus" | "terracotta" | "sage">("eucalyptus");
  const [archRadius, setArchRadius] = useState(140);

  const switchFlora = (plant: "eucalyptus" | "terracotta" | "sage") => {
    soundFx.playBohoPluck();
    setActiveBotanical(plant);
  };

  const handleArchSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    setArchRadius(Number(e.target.value));
    soundFx.playBohoPluck();
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-14 bg-[#FAF6F0] text-[#3D2B1F] font-serif select-none">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-6 border-b border-[#C96E4B]/20">
        <div className="flex items-center gap-4">
          <span className="px-4 py-1 rounded-full bg-[#C96E4B] text-[#FAF6F0] text-xs uppercase tracking-widest font-sans font-medium">
            16 // BOHEMIAN
          </span>
          <span className="text-xs uppercase tracking-wider text-[#87986A] font-sans font-semibold hidden sm:inline">
            ARTISAN TERRACOTTA // BOTANICAL HARVEST
          </span>
        </div>

        <div className="flex items-center gap-3">
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="px-4 py-1 rounded-full text-xs font-sans uppercase font-medium border border-[#C96E4B]/40 hover:bg-[#C96E4B] hover:text-white transition-colors"
            >
              SPECS
            </button>
          )}
        </div>
      </div>

      {/* Main Artisan Content */}
      <div className="my-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-[#C96E4B]">
            <Sprout className="w-4 h-4" /> ORGANIC EARTH CONNECTION
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-normal leading-tight text-[#3D2B1F]">
            Sun-baked <br />
            <span className="italic text-[#C96E4B]">Terracotta.</span>
          </h1>

          <p className="font-sans text-sm sm:text-base text-[#3D2B1F]/70 max-w-md leading-relaxed">
            Dried botanicals, hand-spun linen cloth, fluid Roman arch silhouettes, and warm earth clay. A mindful antidote to cold mechanical sterility.
          </p>

          {/* Plant Selector Tabs */}
          <div className="flex gap-3 pt-2">
            {(["eucalyptus", "terracotta", "sage"] as const).map((item) => (
              <button
                key={item}
                onClick={() => switchFlora(item)}
                className={`px-4 py-2 rounded-full text-xs font-sans uppercase tracking-wider transition-all ${
                  activeBotanical === item
                    ? "bg-[#C96E4B] text-white shadow-md"
                    : "bg-[#F3ECE1] text-[#3D2B1F]/70 hover:text-[#3D2B1F]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Bohemian Arch Card Component */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center p-4">
          <motion.div
            whileHover={{ y: -6 }}
            style={{
              borderRadius: `${archRadius}px ${archRadius}px 24px 24px`,
            }}
            className="w-72 sm:w-80 bg-[#F3ECE1] border border-[#D6C7B2] p-8 shadow-[0_16px_32px_rgba(61,43,31,0.08)] flex flex-col items-center justify-between text-center space-y-6 transition-all duration-300"
          >
            {/* Sun Motif */}
            <div className="w-16 h-16 rounded-full bg-[#FAF6F0] border border-[#C96E4B]/40 flex items-center justify-center text-[#C96E4B] shadow-sm">
              <Sun className="w-8 h-8 stroke-1" />
            </div>

            <div className="space-y-2">
              <div className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#87986A]">
                HERBARIUM ARCHIVE
              </div>
              <h3 className="text-2xl font-normal text-[#3D2B1F]">
                {activeBotanical === "eucalyptus"
                  ? "Silver Dollar Flora"
                  : activeBotanical === "terracotta"
                  ? "Sun-Fired Vessel"
                  : "Wild Meadow Sage"}
              </h3>
              <p className="font-sans text-xs text-[#3D2B1F]/60 max-w-xs leading-relaxed">
                Hand-pressed and shade-dried in warm desert breeze. Retaining the organic curve of natural fiber.
              </p>
            </div>

            {/* Botanical Curve Slider */}
            <div className="w-full pt-4 border-t border-[#D6C7B2]/60 space-y-1">
              <div className="flex justify-between text-[10px] font-sans uppercase text-[#3D2B1F]/60">
                <span>ARCH RADIUS</span>
                <span>{archRadius}PX</span>
              </div>
              <input
                type="range"
                min="60"
                max="180"
                value={archRadius}
                onChange={handleArchSlider}
                aria-label="Arch Radius Slider"
                className="w-full accent-[#C96E4B] h-1 bg-[#D6C7B2] rounded-full cursor-pointer"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer Specs */}
      <div className="pt-6 border-t border-[#C96E4B]/20 flex flex-wrap items-center justify-between gap-4 text-xs font-sans text-[#3D2B1F]/50">
        <div className="flex items-center gap-6">
          <span>PALETTE: TERRACOTTA / SAGE / LINEN</span>
          <span>SILHOUETTE: ARCH 140PX APEX</span>
        </div>
        <span>NATURAL ORGANIC // ARTISAN HERITAGE</span>
      </div>
    </div>
  );
}
