"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MOVEMENTS, MovementData } from "@/data/movementsData";
import { soundFx } from "@/lib/soundFx";
import {
  Compass,
  Volume2,
  VolumeX,
  Code2,
  List,
  Layers,
  ChevronUp,
  Sparkles,
} from "lucide-react";

interface FloatingDockProps {
  currentMovementIndex: number;
  onSelectMovement: (index: number) => void;
  onOpenInspector: () => void;
  viewMode: "stage" | "feed";
  onToggleViewMode: () => void;
}

export default function FloatingDock({
  currentMovementIndex,
  onSelectMovement,
  onOpenInspector,
  viewMode,
  onToggleViewMode,
}: FloatingDockProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [isMuted, setIsMuted] = useState(soundFx.isMuted());

  const toggleSound = () => {
    const muted = soundFx.toggleMute();
    setIsMuted(muted);
    if (!muted) soundFx.playMinimalTick();
  };

  const categories = [
    { id: "all", label: "All (20)" },
    { id: "digital", label: "Digital" },
    { id: "expressive", label: "Expressive" },
    { id: "historical", label: "Historical" },
    { id: "atmospheric", label: "Atmospheric" },
    { id: "minimalist", label: "Minimalist" },
    { id: "modernist", label: "Modernist" },
  ];

  const filteredMovements = MOVEMENTS.filter((m) =>
    filterCategory === "all" ? true : m.category === filterCategory
  );

  const activeMovement = MOVEMENTS[currentMovementIndex];

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 flex flex-col items-center">
      {/* Expanded Grid Drawer */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="mb-4 w-[92vw] max-w-4xl p-5 rounded-3xl bg-black/85 backdrop-blur-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)] text-white"
          >
            {/* Filter Pills */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-white/70" />
                <span className="text-xs font-mono uppercase tracking-widest text-white/80">
                  Select Design Movement
                </span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      soundFx.playMinimalTick();
                      setFilterCategory(cat.id);
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      filterCategory === cat.id
                        ? "bg-white text-black font-semibold shadow-sm"
                        : "bg-white/10 text-white/70 hover:bg-white/20"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 20 Movements Quick Jump Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5 pt-4 max-h-[50vh] overflow-y-auto pr-1">
              {filteredMovements.map((m) => {
                const originalIndex = MOVEMENTS.findIndex((item) => item.id === m.id);
                const isSelected = originalIndex === currentMovementIndex;
                return (
                  <button
                    key={m.id}
                    onClick={() => {
                      soundFx.playMinimalTick();
                      onSelectMovement(originalIndex);
                      setIsExpanded(false);
                    }}
                    className={`p-3 rounded-2xl text-left border transition-all flex flex-col justify-between h-20 relative overflow-hidden group ${
                      isSelected
                        ? "border-white bg-white/20 shadow-lg scale-102"
                        : "border-white/10 bg-white/[0.04] hover:bg-white/10 hover:border-white/30"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-[10px] font-mono text-white/50">{m.number}</span>
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-white/30"
                        style={{ backgroundColor: m.accentColor }}
                      />
                    </div>
                    <span className="text-xs font-semibold tracking-tight text-white group-hover:translate-x-0.5 transition-transform truncate w-full">
                      {m.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Pill Dock Bar */}
      <div className="flex items-center gap-2 p-2 rounded-full bg-black/85 backdrop-blur-2xl border border-white/20 shadow-[0_12px_40px_rgba(0,0,0,0.6)] text-white">
        {/* All Movements Dropup Toggle */}
        <button
          onClick={() => {
            soundFx.playMinimalTick();
            setIsExpanded(!isExpanded);
          }}
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-all text-xs font-medium"
        >
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: activeMovement.accentColor }}
          />
          <span className="font-mono text-white/60">{activeMovement.number}</span>
          <span className="font-semibold text-white max-w-[120px] sm:max-w-[160px] truncate">
            {activeMovement.name}
          </span>
          <ChevronUp
            className={`w-3.5 h-3.5 text-white/70 transition-transform duration-300 ${
              isExpanded ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* View Mode Toggle: Stage vs Feed */}
        <button
          onClick={() => {
            soundFx.playMinimalTick();
            onToggleViewMode();
          }}
          className="p-2 rounded-full hover:bg-white/15 transition-colors text-white/80 hover:text-white"
          title={viewMode === "stage" ? "Switch to Infinite Scroll Feed" : "Switch to Stage Mode"}
        >
          {viewMode === "stage" ? <Layers className="w-4 h-4" /> : <List className="w-4 h-4" />}
        </button>

        {/* Spec Inspector Toggle */}
        <button
          onClick={() => {
            soundFx.playMinimalTick();
            onOpenInspector();
          }}
          className="p-2 rounded-full hover:bg-white/15 transition-colors text-white/80 hover:text-white"
          title="Open Design Tokens & CSS Inspector"
        >
          <Code2 className="w-4 h-4" />
        </button>

        {/* Sound FX Toggle */}
        <button
          onClick={toggleSound}
          className="p-2 rounded-full hover:bg-white/15 transition-colors text-white/80 hover:text-white"
          title={isMuted ? "Unmute Sound FX" : "Mute Sound FX"}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-[#00F0FF]" />}
        </button>
      </div>
    </div>
  );
}
