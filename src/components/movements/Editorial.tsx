"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { BookOpen, Camera, Columns, Compass } from "lucide-react";

export default function Editorial({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [columns, setColumns] = useState<1 | 2 | 3>(2);
  const [dropCapLetter, setDropCapLetter] = useState("T");

  const setColumnMode = (cols: 1 | 2 | 3) => {
    soundFx.playEditorialShutter();
    setColumns(cols);
  };

  const cycleDropCap = () => {
    soundFx.playEditorialShutter();
    const letters = ["T", "V", "M", "E", "A"];
    const nextIdx = (letters.indexOf(dropCapLetter) + 1) % letters.length;
    setDropCapLetter(letters[nextIdx]);
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-14 bg-[#FDFBF7] text-[#1A1A1A] font-editorial selection:bg-[#9E2A2B] selection:text-white">
      {/* Editorial Folio / Top Header */}
      <div className="border-t border-b border-black/40 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="text-xs uppercase tracking-[0.25em] font-sans font-semibold text-black/60">
            VOL. XXIV // NO. 04
          </span>
          <span className="text-xs uppercase tracking-[0.2em] font-sans font-bold text-[#9E2A2B] hidden sm:inline">
            12 // EDITORIAL HAUTE COUTURE
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs uppercase tracking-[0.15em] font-sans font-medium text-black/40 hidden md:inline">
            PARIS • MILAN • NEW YORK
          </span>
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="text-xs uppercase tracking-[0.15em] font-sans font-bold px-3 py-1 border border-black/30 hover:border-black transition-colors"
            >
              SPECS
            </button>
          )}
        </div>
      </div>

      {/* Main Magazine Masthead */}
      <div className="my-auto py-10 space-y-8">
        <div className="text-center space-y-2">
          <div className="text-[11px] uppercase tracking-[0.35em] font-sans font-bold text-[#9E2A2B]">
            THE AUTUMN ISSUE // SPECIAL EDITION
          </div>
          <h1 className="text-6xl sm:text-8xl md:text-9xl font-normal tracking-tight uppercase leading-[0.9] text-black">
            Cadence
          </h1>
          <div className="w-24 h-[1px] bg-black/40 mx-auto my-3" />
          <p className="text-sm italic text-black/60 max-w-lg mx-auto font-serif">
            A study in typographic architecture, dramatic scale contrast, and breathing paper white.
          </p>
        </div>

        {/* Dynamic Multi-Column Body Text Grid */}
        <div className="max-w-5xl mx-auto pt-6 border-t border-black/15">
          <div
            className={`transition-all duration-300 gap-8 ${
              columns === 1
                ? "max-w-2xl mx-auto"
                : columns === 2
                ? "grid grid-cols-1 md:grid-cols-2"
                : "grid grid-cols-1 md:grid-cols-3"
            }`}
          >
            {/* Column 1 with dynamic Drop-Cap */}
            <div className="space-y-4">
              <p className="text-sm sm:text-base leading-relaxed text-black/85 text-justify">
                <span
                  onClick={cycleDropCap}
                  className="float-left text-6xl sm:text-7xl font-bold leading-none pr-3 pt-1 text-[#9E2A2B] cursor-pointer select-none hover:opacity-75 transition-opacity font-serif"
                >
                  {dropCapLetter}
                </span>
                he discipline of print editorial design resides in the tension between disciplined structure and deliberate whitespace. When ink meets archival bond paper, typography ceases to be mere speech—it becomes monuments in miniature.
              </p>
              <p className="text-sm leading-relaxed text-black/70 text-justify">
                High contrast serif typefaces such as Bodoni and Playfair Display command authority through their razor hairlines and monumental vertical stems.
              </p>
            </div>

            {/* Column 2 */}
            {columns >= 2 && (
              <div className="space-y-4 border-l border-black/10 pl-0 md:pl-8">
                <div className="text-xs uppercase tracking-[0.2em] font-sans font-bold text-black/40 border-b border-black/10 pb-1">
                  SEC. II // PROPORTION
                </div>
                <p className="text-sm leading-relaxed text-black/75 text-justify">
                  Every divider is tuned to a hairline 0.5px. Headlines tower at monumental scale, while captions retreat into understated geometric sans annotations.
                </p>
                <blockquote className="border-l-2 border-[#9E2A2B] pl-4 italic text-sm text-black/90 font-serif my-3">
                  &ldquo;A magazine page is an open stage where silence speaks louder than decoration.&rdquo;
                </blockquote>
              </div>
            )}

            {/* Column 3 */}
            {columns === 3 && (
              <div className="space-y-4 border-l border-black/10 pl-0 md:pl-8">
                <div className="text-xs uppercase tracking-[0.2em] font-sans font-bold text-black/40 border-b border-black/10 pb-1">
                  SEC. III // SPECIMEN
                </div>
                <p className="text-sm leading-relaxed text-black/75 text-justify">
                  Notice how multi-column rhythm creates natural eye resting zones. The rhythmic pace slows reader cognition into an appreciative, contemplative cadence.
                </p>
                <div className="p-3 bg-black/[0.03] text-xs font-sans text-black/60 space-y-1">
                  <div>RULER: 12-POINT LEADING</div>
                  <div>KERNING: OPTICAL METRICS</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Layout Column Controls */}
        <div className="max-w-md mx-auto pt-6 flex items-center justify-center gap-4">
          <span className="text-xs uppercase tracking-wider font-sans font-semibold text-black/40">
            LAYOUT COLUMNS:
          </span>
          <div className="flex border border-black/20 p-1 bg-white">
            {([1, 2, 3] as const).map((num) => (
              <button
                key={num}
                onClick={() => setColumnMode(num)}
                className={`px-4 py-1 text-xs font-sans font-bold uppercase transition-colors ${
                  columns === num ? "bg-black text-white" : "text-black/60 hover:text-black"
                }`}
              >
                {num} COL
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Editorial Colophon / Footer */}
      <div className="border-t border-black/30 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs font-sans text-black/50">
        <div className="flex items-center gap-6">
          <span>TYPE: BODONI MODA &amp; PLAYFAIR</span>
          <span>HAIRLINE: 0.5PX ARCHIVAL</span>
        </div>
        <span className="tracking-widest uppercase">PRINTED IN VERMILION &amp; CARBON</span>
      </div>
    </div>
  );
}
