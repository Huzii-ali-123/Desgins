"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { Cpu, Radio, Shield, Terminal, Crosshair, Zap } from "lucide-react";

export default function Futuristic({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [powerLevel, setPowerLevel] = useState(86);
  const [shieldActive, setShieldActive] = useState(true);
  const [targetLock, setTargetLock] = useState(false);
  const [telemetryValues, setTelemetryValues] = useState([42, 68, 85, 93, 71, 54, 88, 62]);

  // Periodic subtle telemetry fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetryValues((prev) =>
        prev.map((v) => Math.min(99, Math.max(20, v + (Math.floor(Math.random() * 9) - 4))))
      );
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  const handlePowerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPowerLevel(Number(e.target.value));
    soundFx.playFuturisticChirp();
  };

  const toggleShield = () => {
    soundFx.playFuturisticChirp();
    setShieldActive(!shieldActive);
  };

  const toggleTarget = () => {
    soundFx.playFuturisticChirp();
    setTargetLock(!targetLock);
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-12 bg-[#05050A] text-[#00F0FF] font-cyber overflow-hidden selection:bg-[#00F0FF] selection:text-[#05050A]">
      {/* Background Cyber Grid & HUD Lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, #00F0FF 1px, transparent 1px),
            linear-gradient(to bottom, #00F0FF 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />
      {/* Scanline sweep */}
      <div className="absolute inset-0 pointer-events-none futuristic-scanline opacity-30" />

      {/* Header Telemetry */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#00F0FF]/30 pb-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-[#00F0FF]/10 border border-[#00F0FF] cut-corners-sm">
            <Radio className="w-3.5 h-3.5 animate-pulse text-[#00F0FF]" />
            <span className="text-xs font-mono font-bold tracking-widest uppercase">
              SYS.03 // FUTURISTIC HUD
            </span>
          </div>
          <span className="text-[11px] text-[#00F0FF]/60 font-mono hidden md:inline">
            COORDS: 42°51&apos;N 12°38&apos;E // MK-VII QUANTUM
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-[#00F0FF]/80 font-mono flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-ping" />
            ONLINE
          </span>
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="px-3 py-1 text-xs border border-[#00F0FF]/50 bg-[#00F0FF]/10 hover:bg-[#00F0FF] hover:text-[#05050A] transition-colors uppercase cut-corners-sm"
            >
              [ SPECS ]
            </button>
          )}
        </div>
      </div>

      {/* Center Layout: Sci-Fi Manifesto & Interactive Hologram */}
      <div className="relative z-10 my-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center gap-2 text-xs text-[#FFB800] tracking-widest uppercase font-mono">
            <Terminal className="w-4 h-4" />
            QUANTUM DISPLACEMENT INTERFACE
          </div>

          <h1 className="text-5xl sm:text-7xl font-futuristic font-black tracking-wider uppercase text-white leading-tight">
            NEXT-GEN <br />
            <span className="text-[#00F0FF] drop-shadow-[0_0_15px_rgba(0,240,255,0.7)]">
              TELEMETRY
            </span>
          </h1>

          <p className="text-sm text-[#00F0FF]/70 font-mono max-w-lg leading-relaxed">
            High-contrast angular ergonomics. Chamfered geometries, glowing vector reticles, and sub-orbital diagnostics render machine logic into human light.
          </p>

          {/* Quick HUD Metrics */}
          <div className="grid grid-cols-3 gap-3 pt-4">
            <div className="p-3 bg-[#0A101D] border-l-2 border-[#00F0FF] cut-corners-sm">
              <div className="text-[10px] text-[#00F0FF]/50 uppercase font-mono">REACTOR FLUX</div>
              <div className="text-lg font-bold text-white font-futuristic">{powerLevel}.4 GW</div>
            </div>
            <div className="p-3 bg-[#0A101D] border-l-2 border-[#FFB800] cut-corners-sm">
              <div className="text-[10px] text-[#FFB800]/60 uppercase font-mono">BARRIER DEFENSE</div>
              <div className="text-lg font-bold text-[#FFB800] font-futuristic">
                {shieldActive ? "ACTIVE" : "OFFLINE"}
              </div>
            </div>
            <div className="p-3 bg-[#0A101D] border-l-2 border-[#00F0FF] cut-corners-sm">
              <div className="text-[10px] text-[#00F0FF]/50 uppercase font-mono">OPTICAL LOCK</div>
              <div className="text-lg font-bold text-white font-futuristic">
                {targetLock ? "ACQUIRED" : "STANDBY"}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Telemetry Console */}
        <div className="lg:col-span-6 bg-[#070B14]/90 border border-[#00F0FF]/40 p-6 cut-corners-lg shadow-[0_0_30px_rgba(0,240,255,0.15)] relative backdrop-blur-md space-y-6">
          {/* Angular Corner Accents */}
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#00F0FF] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#00F0FF] pointer-events-none" />

          <div className="flex items-center justify-between border-b border-[#00F0FF]/20 pb-3">
            <span className="text-xs uppercase tracking-widest font-mono text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#00F0FF]" /> TACTICAL RETICLE &amp; SPECTRUM
            </span>
            <span className="text-[10px] font-mono text-[#00F0FF]/60">FREQ: 2.45 THz</span>
          </div>

          {/* Interactive Targeting Reticle */}
          <div
            onClick={toggleTarget}
            className="relative h-44 bg-[#03060C] border border-[#00F0FF]/20 flex items-center justify-center cursor-pointer group overflow-hidden"
          >
            {/* Outer Rotating Crosshair */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="absolute w-32 h-32 rounded-full border border-dashed border-[#00F0FF]/40"
            />
            {/* Inner Reticle */}
            <motion.div
              animate={{ scale: targetLock ? [1, 1.15, 1] : 1 }}
              transition={{ repeat: targetLock ? Infinity : 0, duration: 1.2 }}
              className={`w-16 h-16 rounded-full border-2 flex items-center justify-center transition-colors ${
                targetLock ? "border-[#FF0055] bg-[#FF0055]/10" : "border-[#00F0FF] bg-[#00F0FF]/5"
              }`}
            >
              <Crosshair
                className={`w-8 h-8 transition-colors ${
                  targetLock ? "text-[#FF0055]" : "text-[#00F0FF]"
                }`}
              />
            </motion.div>

            <div className="absolute bottom-2 left-3 text-[10px] font-mono text-[#00F0FF]/60">
              CLICK TO TOGGLE TARGET LOCK
            </div>
            <div className="absolute top-2 right-3 text-[10px] font-mono text-white">
              {targetLock ? "TARGET: LOCKED (0.002ms)" : "SEEKING..."}
            </div>
          </div>

          {/* Live Frequency Bar Graphs */}
          <div className="space-y-2">
            <div className="flex justify-between text-[11px] font-mono text-[#00F0FF]/70">
              <span>SPECTRAL HARMONICS</span>
              <span>CH: 01 - 08</span>
            </div>
            <div className="grid grid-cols-8 gap-1.5 h-12 items-end bg-[#03060C] p-2 border border-[#00F0FF]/20">
              {telemetryValues.map((val, i) => (
                <div key={i} className="w-full bg-[#00F0FF]/10 h-full flex items-end">
                  <motion.div
                    className="w-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]"
                    animate={{ height: `${val}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Reactor Power Modulation & Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white">QUANTUM OUTPUT</span>
              <span className="text-[#00F0FF] font-bold">{powerLevel}% CORE</span>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              value={powerLevel}
              onChange={handlePowerChange}
              aria-label="Quantum Output Slider"
              className="w-full accent-[#00F0FF] bg-[#00F0FF]/20 h-1.5 cursor-pointer appearance-none"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={toggleShield}
              className={`flex-1 py-2 text-xs font-mono uppercase tracking-wider border flex items-center justify-center gap-2 transition-all cut-corners-sm ${
                shieldActive
                  ? "border-[#00F0FF] bg-[#00F0FF]/20 text-white shadow-[0_0_12px_rgba(0,240,255,0.4)]"
                  : "border-white/20 bg-transparent text-white/40"
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              SHIELD: {shieldActive ? "ENGAGED" : "OFFLINE"}
            </button>
            <button
              onClick={() => {
                soundFx.playFuturisticChirp();
                setPowerLevel(100);
              }}
              className="px-4 py-2 text-xs font-mono uppercase tracking-wider border border-[#FFB800] bg-[#FFB800]/10 text-[#FFB800] hover:bg-[#FFB800] hover:text-black transition-colors cut-corners-sm flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5" /> OVERDRIVE
            </button>
          </div>
        </div>
      </div>

      {/* Footer System Status */}
      <div className="relative z-10 border-t border-[#00F0FF]/20 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#00F0FF]/50">
        <div className="flex items-center gap-6">
          <span>COLOR: #05050A / #00F0FF</span>
          <span>CLIP-PATH: POLYGON ANGLES</span>
          <span>HUD REFRESH: 120 FPS</span>
        </div>
        <span className="text-[#00F0FF]/80">STATUS: CALIBRATED</span>
      </div>
    </div>
  );
}
