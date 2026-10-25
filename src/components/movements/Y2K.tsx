"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { Play, Pause, Disc, Sparkles, Star, Volume2 } from "lucide-react";

export default function Y2K({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [volume, setVolume] = useState(82);

  const togglePlayback = () => {
    soundFx.playY2kSparkle();
    setIsPlaying(!isPlaying);
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(Number(e.target.value));
    soundFx.playY2kSparkle();
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-12 bg-[#0E1326] text-white font-y2k overflow-hidden select-none border-4 border-[#C084FC]">
      {/* Background Holographic Shimmer Gradients */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-gradient-to-r from-[#00E5FF]/30 to-[#C084FC]/30 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-l from-[#FF007A]/25 to-[#00E5FF]/25 blur-3xl pointer-events-none" />

      {/* Early 2000s Top Navigation Bar */}
      <div className="relative z-10 flex items-center justify-between p-3 rounded-full bg-gradient-to-r from-white/15 via-white/5 to-white/15 border border-white/40 shadow-[0_8px_20px_rgba(0,229,255,0.25)] backdrop-blur-md">
        <div className="flex items-center gap-3 pl-2">
          <span className="w-4 h-4 rounded-full bg-[#00E5FF] animate-pulse shadow-[0_0_8px_#00E5FF]" />
          <span className="text-xs uppercase font-bold tracking-widest text-[#00E5FF]">
            13 // Y2K CYBER AESTHETIC
          </span>
        </div>

        <div className="flex items-center gap-3 pr-2">
          <span className="text-[11px] font-mono text-white/60 hidden sm:inline">
            ★ MILLENNIUM EDITION ★
          </span>
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="px-4 py-1 rounded-full text-xs font-bold uppercase bg-gradient-to-b from-white to-[#94A3B8] text-black border border-white shadow-md active:translate-y-0.5"
            >
              SPECS
            </button>
          )}
        </div>
      </div>

      {/* Main Chrome Typography & Cyber-Player */}
      <div className="relative z-10 my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#00E5FF]/20 to-[#C084FC]/20 border border-white/30 text-xs text-[#00E5FF] shadow-inner">
            <Star className="w-3.5 h-3.5 fill-[#00E5FF]" /> FUTURE TECHNO OPTIMISM
          </div>

          <h1 className="text-6xl sm:text-8xl font-black tracking-tight leading-none text-chrome drop-shadow-[0_8px_20px_rgba(192,132,252,0.4)]">
            CHROME <br />
            <span>DREAMS</span>
          </h1>

          <p className="font-sans text-sm text-white/75 max-w-md leading-relaxed font-medium">
            Turn-of-the-millennium digital utopia. Liquid chrome logotypes, bubblegum translucent iMac shells, cyber-grunge starbursts, and desktop media player skins.
          </p>

          {/* Starburst Badge Strip */}
          <div className="flex items-center gap-3 pt-2">
            <div className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#FF007A] to-[#C084FC] text-white text-xs font-black shadow-lg border border-white/50">
              ★ MP3_AUDIO_RIP
            </div>
            <div className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#3B82F6] text-black text-xs font-black shadow-lg border border-white/50">
              CYBER_PULSE 2000
            </div>
          </div>
        </div>

        {/* Interactive Winamp Cyber Media Player */}
        <div className="lg:col-span-6 p-6 sm:p-8 rounded-[36px] bg-gradient-to-b from-[#1E293B] to-[#0F172A] border-2 border-white/40 shadow-[0_20px_50px_rgba(0,229,255,0.3)] relative overflow-hidden space-y-6">
          {/* Bezel Shimmer Accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/80 to-transparent" />

          {/* Glowing Green LCD Display */}
          <div className="p-4 rounded-2xl bg-[#064E3B] border-2 border-[#10B981] shadow-inner font-mono space-y-2">
            <div className="flex justify-between text-[11px] text-[#A7F3D0]">
              <span>WIN-AUDIO 2.91 // PRO</span>
              <span>128 KBPS STEREO</span>
            </div>
            <div className="text-lg sm:text-xl font-black text-[#34D399] tracking-wider truncate">
              CYBER_TRANCE_01.MP3
            </div>
            {/* Animated Equalizer Bars */}
            <div className="flex items-end gap-1 h-8 pt-2">
              {Array.from({ length: 16 }).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    height: isPlaying ? [10, 28, 14, 32, 8][i % 5] : 4,
                  }}
                  transition={{
                    repeat: isPlaying ? Infinity : 0,
                    duration: 0.6 + (i % 4) * 0.15,
                    ease: "easeInOut",
                  }}
                  className="flex-1 bg-[#34D399] rounded-t-sm"
                />
              ))}
            </div>
          </div>

          {/* Interactive Player Controls */}
          <div className="flex items-center justify-between gap-4 pt-2">
            {/* Spinning Cyber Disc Icon */}
            <motion.div
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ repeat: isPlaying ? Infinity : 0, duration: 4, ease: "linear" }}
              className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#94A3B8] via-white to-[#CBD5E1] border-2 border-black flex items-center justify-center shadow-lg"
            >
              <div className="w-4 h-4 rounded-full bg-[#0E1326] border border-white" />
            </motion.div>

            {/* Bubble Play/Pause Button */}
            <button
              onClick={togglePlayback}
              className="px-8 py-3 rounded-full font-black text-sm uppercase bg-gradient-to-b from-[#00E5FF] to-[#0284C7] text-black border border-white shadow-[0_4px_15px_rgba(0,229,255,0.6)] active:translate-y-1 flex items-center gap-2"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black" />}
              {isPlaying ? "PAUSE" : "PLAY"}
            </button>

            {/* Volume Scrub */}
            <div className="flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-[#00E5FF]" />
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={handleVolume}
                aria-label="Volume Slider"
                className="w-20 accent-[#00E5FF] h-1.5 bg-white/20 rounded-full cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer Specs */}
      <div className="relative z-10 border-t border-white/20 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-white/50">
        <div className="flex items-center gap-4">
          <span>GRADIENT: LIQUID CHROME</span>
          <span>PLASTIC: TRANSLUCENT CYAN</span>
        </div>
        <span>Y2K DIGI-NOSTALGIA // 1999 VIBES</span>
      </div>
    </div>
  );
}
