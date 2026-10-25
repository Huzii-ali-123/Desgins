"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { Terminal, ShieldAlert, Zap, Cpu, Flame } from "lucide-react";

export default function Cyberpunk({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [glitchIntensity, setGlitchIntensity] = useState(2);
  const [overloadActive, setOverloadActive] = useState(false);
  const [commandLogs, setCommandLogs] = useState<string[]>([
    "[SYS_BOOT] ICE_BREAKER_v2.09 LOADED",
    "[NET_WATCH] SUB-DERMAL FIBER: UNENCRYPTED",
    "[STATUS] BLACK-MARKET NEURAL LINK: ACTIVE",
  ]);

  const triggerOverload = () => {
    soundFx.playCyberGlitch();
    setOverloadActive(true);
    setCommandLogs((prev) => [
      ...prev.slice(-4),
      `[OVERLOAD_${Date.now().toString().slice(-4)}] VOLTAGE SPIKE DETECTED // 100% FLUX`,
    ]);
    setTimeout(() => setOverloadActive(false), 800);
  };

  const handleGlitchSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    setGlitchIntensity(Number(e.target.value));
    soundFx.playCyberGlitch();
  };

  const injectPayload = () => {
    soundFx.playCyberGlitch();
    const payloads = [
      "[INJECT] GHOST PROTOCOL // ARASAKA MAINFRAME BUMBLED",
      "[INJECT] CHROMATIC MATRIX // MEMORY DUMP OVERFLOW",
      "[INJECT] NEON OVERRIDE // SUB-GRID SHUTDOWN",
    ];
    const picked = payloads[Math.floor(Math.random() * payloads.length)];
    setCommandLogs((prev) => [...prev.slice(-4), picked]);
  };

  return (
    <div
      className={`relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-12 bg-[#0A0A0E] text-[#00F0FF] font-cyber overflow-hidden select-none border-4 border-[#FF0055] transition-all duration-100 ${
        overloadActive ? "invert" : ""
      }`}
    >
      {/* Background Japanese Tech Grid & Scanline */}
      <div className="absolute inset-0 pointer-events-none futuristic-scanline opacity-40 z-0" />
      <div className="absolute top-4 right-6 text-6xl font-black text-[#FF0055]/10 pointer-events-none tracking-tighter">
        サイバーパンク // 2088
      </div>

      {/* Top HUD Strip */}
      <div className="relative z-10 flex items-center justify-between border-b-2 border-[#FF0055] pb-4">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 bg-[#FF0055] text-white text-xs font-bold uppercase tracking-widest cut-corners-sm">
            07 // CYBERPUNK
          </span>
          <span className="text-xs text-[#FFE600] font-mono tracking-wider hidden sm:inline">
            NEURAL ICE-BREAKER // [UNENCRYPTED]
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={triggerOverload}
            className="px-3 py-1 text-xs bg-[#FFE600] text-black font-black uppercase tracking-wider hover:bg-[#FF0055] hover:text-white transition-colors cut-corners-sm flex items-center gap-1"
          >
            <Zap className="w-3.5 h-3.5" /> OVERLOAD
          </button>
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="px-3 py-1 text-xs border border-[#00F0FF] text-[#00F0FF] hover:bg-[#00F0FF] hover:text-black uppercase cut-corners-sm transition-colors"
            >
              SPECS
            </button>
          )}
        </div>
      </div>

      {/* Center Manifesto & Cyber Deck */}
      <div className="relative z-10 my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-2 py-0.5 bg-[#FF0055]/20 border border-[#FF0055] text-xs text-[#FF0055] uppercase font-mono">
            <ShieldAlert className="w-3.5 h-3.5 animate-pulse" /> HIGH TECH // LOW LIFE
          </div>

          <h1
            className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-wider leading-none text-white transition-all"
            style={{
              textShadow: `${-glitchIntensity * 2}px 0 #00F0FF, ${glitchIntensity * 2}px 0 #FF0055, 0 0 15px rgba(255, 0, 85, 0.6)`,
            }}
          >
            NEON <br />
            <span className="text-[#FFE600]">DYSTOPIA.</span>
          </h1>

          <p className="font-mono text-sm text-[#00F0FF]/80 max-w-md leading-relaxed">
            Wet asphalt illuminated by neon billboard advertisements. Neural implants, chromatic distortion, high voltage telemetry, and zero corporate empathy.
          </p>

          {/* Barcode & Tech Specs */}
          <div className="flex items-center gap-4 pt-2">
            <div className="h-10 w-36 bg-[#FFE600] flex items-center justify-around px-1">
              {Array.from({ length: 18 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-black h-full"
                  style={{ width: `${(i % 3) + 1}px` }}
                />
              ))}
            </div>
            <span className="text-[10px] font-mono text-[#FF0055] leading-tight">
              ID: 884-JAP-CYBER <br /> SEC_LVL: COMPROMISED
            </span>
          </div>
        </div>

        {/* Interactive Neural Terminal Deck */}
        <div className="lg:col-span-6 bg-[#040407] border-2 border-[#00F0FF] p-6 cut-corners-lg shadow-[0_0_25px_rgba(0,240,255,0.25)] space-y-5">
          <div className="flex items-center justify-between border-b border-[#00F0FF]/30 pb-2">
            <div className="flex items-center gap-2 text-xs text-[#FFE600] font-mono">
              <Terminal className="w-4 h-4" /> CYBER_DECK // ICE_CONSOLE
            </div>
            <span className="text-[10px] font-mono text-[#FF0055] animate-pulse">
              ● RECORDING
            </span>
          </div>

          {/* Scrolling Command Terminal */}
          <div className="h-36 bg-[#090912] border border-[#00F0FF]/30 p-3 font-mono text-xs space-y-1.5 overflow-y-auto">
            {commandLogs.map((log, i) => (
              <div
                key={i}
                className={
                  log.includes("OVERLOAD")
                    ? "text-[#FF0055] font-bold"
                    : log.includes("INJECT")
                    ? "text-[#FFE600]"
                    : "text-[#00F0FF]/80"
                }
              >
                {log}
              </div>
            ))}
          </div>

          {/* Glitch Intensity Modulation Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white">CHROMATIC ABERRATION</span>
              <span className="text-[#FF0055]">{glitchIntensity} PX DISPLACEMENT</span>
            </div>
            <input
              type="range"
              min="0"
              max="6"
              value={glitchIntensity}
              onChange={handleGlitchSlider}
              aria-label="Chromatic Aberration Intensity Slider"
              className="w-full accent-[#FF0055] bg-[#FF0055]/30 h-1.5 cursor-pointer appearance-none"
            />
          </div>

          {/* Interactive Action Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={injectPayload}
              className="flex-1 py-2 text-xs font-mono uppercase tracking-wider bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF] hover:bg-[#00F0FF] hover:text-black transition-all cut-corners-sm flex items-center justify-center gap-1.5"
            >
              <Cpu className="w-3.5 h-3.5" /> INJECT PAYLOAD
            </button>
            <button
              onClick={triggerOverload}
              className="px-4 py-2 text-xs font-mono uppercase tracking-wider bg-[#FF0055] text-white hover:bg-white hover:text-[#FF0055] transition-all cut-corners-sm flex items-center gap-1.5"
            >
              <Flame className="w-3.5 h-3.5" /> OVERVOLT
            </button>
          </div>
        </div>
      </div>

      {/* Footer System Strip */}
      <div className="relative z-10 border-t-2 border-[#FF0055] pt-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#00F0FF]/60">
        <div className="flex items-center gap-4">
          <span className="text-[#FF0055]">#FF0055 NEON PINK</span>
          <span className="text-[#00F0FF]">#00F0FF CYBER CYAN</span>
          <span className="text-[#FFE600]">#FFE600 HAZARD</span>
        </div>
        <span>SHOCK RESISTANT MATRIX // CYBERPUNK 2088</span>
      </div>
    </div>
  );
}
