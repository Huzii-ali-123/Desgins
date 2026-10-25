"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { Disc3, Disc, Play, Pause, Radio } from "lucide-react";

export default function Retro({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [rpm, setRpm] = useState<33 | 45>(33);
  const [trackIndex, setTrackIndex] = useState(0);

  const TRACKS = [
    { title: "SUNSET HIGHWAY", artist: "GROOVE QUINTET", year: "1974" },
    { title: "AVOCADO DREAMS", artist: "THE BRASS STRIP", year: "1978" },
    { title: "MUSTARD GOLD", artist: "VINTAGE CASSETTE", year: "1982" },
  ];

  const togglePlayback = () => {
    soundFx.playRetroVinyl();
    setIsPlaying(!isPlaying);
  };

  const toggleRpm = () => {
    soundFx.playRetroVinyl();
    setRpm((prev) => (prev === 33 ? 45 : 33));
  };

  const nextTrack = () => {
    soundFx.playRetroVinyl();
    setTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-12 bg-[#FBF3E4] text-[#2D4263] font-retro overflow-hidden select-none border-t-8 border-b-8 border-[#C84B31]">
      {/* 70s Rainbow Stripe Arc in Top Right */}
      <div className="absolute -top-16 -right-16 w-80 h-80 pointer-events-none opacity-25">
        <div className="w-full h-full rounded-full border-[20px] border-[#E5A93C] border-t-transparent border-l-transparent">
          <div className="w-full h-full rounded-full border-[20px] border-[#C84B31] -m-5">
            <div className="w-full h-full rounded-full border-[20px] border-[#2D4263] -m-5" />
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between border-b-4 border-[#C84B31] pb-4">
        <div className="flex items-center gap-4">
          <span className="px-4 py-1.5 rounded-full bg-[#C84B31] text-[#FBF3E4] text-xs uppercase tracking-widest border-2 border-[#2D4263] shadow-[3px_3px_0_#2D4263]">
            06 // RETRO 70s / 80s
          </span>
          <span className="text-xs uppercase tracking-wider text-[#C84B31] font-sans font-bold hidden sm:inline">
            STEREO HI-FI // ANALOG WARMTH
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleRpm}
            className="px-3 py-1 text-xs bg-[#E5A93C] text-[#2D4263] border-2 border-[#2D4263] rounded-full font-bold shadow-[2px_2px_0_#2D4263] active:translate-x-0.5 active:translate-y-0.5"
          >
            {rpm} RPM
          </button>
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="px-3 py-1 text-xs bg-[#2D4263] text-[#FBF3E4] rounded-full border-2 border-[#C84B31] shadow-[2px_2px_0_#C84B31] active:translate-x-0.5 active:translate-y-0.5"
            >
              SPECS
            </button>
          )}
        </div>
      </div>

      {/* Main Groove Manifesto & Turntable */}
      <div className="relative z-10 my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E5A93C]/40 border border-[#C84B31] rounded-full text-xs text-[#C84B31] font-sans font-black uppercase">
            <Radio className="w-3.5 h-3.5" /> VACUUM TUBE FIDELITY
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-shrikhand tracking-tight leading-none text-[#C84B31]">
            Warm <br />
            <span className="text-[#E5A93C] drop-shadow-[4px_4px_0_#2D4263]">Groove.</span>
          </h1>

          <p className="font-sans text-base text-[#2D4263]/80 font-medium max-w-md leading-relaxed">
            Rich earthy pigments: burnt mustard, sun-baked terracotta, and avocado velvet. Voluptuous curves and analog warmth before digital sharpness flattened the groove.
          </p>

          {/* Track Info Card */}
          <div className="p-4 bg-[#E5A93C]/20 border-3 border-[#C84B31] rounded-2xl max-w-sm flex items-center justify-between shadow-[4px_4px_0_#2D4263]">
            <div className="space-y-0.5 font-sans">
              <div className="text-[10px] uppercase font-bold text-[#C84B31]">NOW SPINNING</div>
              <div className="text-sm font-black text-[#2D4263] font-retro">{TRACKS[trackIndex].title}</div>
              <div className="text-xs text-[#2D4263]/70">{TRACKS[trackIndex].artist} • {TRACKS[trackIndex].year}</div>
            </div>
            <button
              onClick={nextTrack}
              className="px-3 py-1.5 bg-[#C84B31] text-white text-xs rounded-full font-bold shadow-[2px_2px_0_#2D4263] active:translate-x-0.5 active:translate-y-0.5"
            >
              SKIP
            </button>
          </div>
        </div>

        {/* Interactive 33 RPM Turntable Deck */}
        <div className="lg:col-span-6 p-6 sm:p-8 bg-[#E5A93C] border-4 border-[#2D4263] rounded-3xl shadow-[10px_10px_0_#C84B31] flex flex-col items-center justify-center relative">
          {/* Woodgrain & Screws */}
          <div className="w-full flex justify-between items-center pb-4 border-b-2 border-[#2D4263]/30">
            <span className="text-xs font-black uppercase tracking-widest text-[#2D4263]">
              MODEL 74-DELUXE TURNTABLE
            </span>
            <span className="text-xs font-sans font-bold px-2 py-0.5 bg-[#FBF3E4] rounded-full border border-[#2D4263]">
              {isPlaying ? "33⅓ SPEED LOCKED" : "STOPPED"}
            </span>
          </div>

          {/* Turntable Platter & Vinyl Disc */}
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 my-6 flex items-center justify-center bg-[#2D4263]/20 rounded-full border-4 border-[#2D4263]">
            {/* Spinning Vinyl Record */}
            <motion.div
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{
                repeat: isPlaying ? Infinity : 0,
                duration: rpm === 33 ? 3.5 : 2.4,
                ease: "linear",
              }}
              className="w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-[#1A1A1A] border-4 border-black relative flex items-center justify-center shadow-2xl"
              style={{
                backgroundImage: `
                  repeating-radial-gradient(circle, #1A1A1A 0px, #1A1A1A 4px, #2A2A2A 5px, #1A1A1A 6px)
                `,
              }}
            >
              {/* Vinyl Center Label */}
              <div className="w-20 h-20 rounded-full bg-[#C84B31] border-4 border-[#E5A93C] flex flex-col items-center justify-center text-center p-1 shadow-inner">
                <Disc className="w-5 h-5 text-[#FBF3E4]" />
                <span className="text-[8px] font-sans font-bold text-[#FBF3E4] uppercase leading-none mt-1">
                  HI-FI
                </span>
                <span className="text-[7px] text-[#E5A93C] font-mono leading-none">
                  {rpm} RPM
                </span>
              </div>
            </motion.div>

            {/* Tonearm */}
            <motion.div
              animate={{ rotate: isPlaying ? 24 : 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute -top-3 -right-2 w-16 h-36 origin-top-right pointer-events-none z-20"
            >
              <div className="w-2 h-24 bg-[#D1D5DB] border border-black shadow-md mx-auto" />
              <div className="w-5 h-8 bg-[#C84B31] border-2 border-black -ml-1.5 rounded-sm shadow-md" />
            </motion.div>
          </div>

          {/* Turntable Control Strip */}
          <div className="w-full flex items-center justify-between pt-4 border-t-2 border-[#2D4263]/30">
            <button
              onClick={togglePlayback}
              className="px-5 py-2 rounded-full bg-[#C84B31] text-[#FBF3E4] font-bold text-xs uppercase flex items-center gap-2 border-2 border-[#2D4263] shadow-[3px_3px_0_#2D4263] active:translate-x-0.5 active:translate-y-0.5"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isPlaying ? "STOP PLATTER" : "START PLATTER"}
            </button>

            <button
              onClick={toggleRpm}
              className="px-4 py-2 rounded-full bg-[#FBF3E4] text-[#2D4263] font-bold text-xs border-2 border-[#2D4263] shadow-[3px_3px_0_#2D4263] active:translate-x-0.5 active:translate-y-0.5"
            >
              SPEED: {rpm}
            </button>
          </div>
        </div>
      </div>

      {/* Footer Spec */}
      <div className="relative z-10 border-t-4 border-[#C84B31] pt-4 flex flex-wrap items-center justify-between gap-4 text-xs font-sans font-bold text-[#2D4263]">
        <div className="flex items-center gap-4">
          <span>PALETTE: #E5A93C / #C84B31 / #2D4263</span>
          <span>CURVATURE: ROUNDED GROOVY</span>
        </div>
        <span>AESTHETIC: 1970s ANALOG SOUNDBOARD</span>
      </div>
    </div>
  );
}
