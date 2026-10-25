"use client";

import React, { useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { soundFx } from "@/lib/soundFx";

interface StageControlsProps {
  currentIndex: number;
  totalCount: number;
  onPrev: () => void;
  onNext: () => void;
}

export default function StageControls({
  currentIndex,
  totalCount,
  onPrev,
  onNext,
}: StageControlsProps) {
  // Keyboard arrow navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        soundFx.playMinimalTick();
        onPrev();
      } else if (e.key === "ArrowRight") {
        soundFx.playMinimalTick();
        onNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onPrev, onNext]);

  return (
    <>
      {/* Floating Prev Button */}
      <button
        onClick={() => {
          soundFx.playMinimalTick();
          onPrev();
        }}
        aria-label="Previous Movement"
        className="fixed left-4 top-1/2 transform -translate-y-1/2 z-40 p-3 rounded-full bg-black/40 hover:bg-black/80 text-white backdrop-blur-md border border-white/20 shadow-xl transition-all hover:scale-110 active:scale-95 group hidden md:flex items-center justify-center"
      >
        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
      </button>

      {/* Floating Next Button */}
      <button
        onClick={() => {
          soundFx.playMinimalTick();
          onNext();
        }}
        aria-label="Next Movement"
        className="fixed right-4 top-1/2 transform -translate-y-1/2 z-40 p-3 rounded-full bg-black/40 hover:bg-black/80 text-white backdrop-blur-md border border-white/20 shadow-xl transition-all hover:scale-110 active:scale-95 group hidden md:flex items-center justify-center"
      >
        <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
      </button>

      {/* Progress pill at top right */}
      <div className="fixed top-5 right-5 z-40 px-3.5 py-1.5 rounded-full bg-black/60 text-white backdrop-blur-md border border-white/20 text-xs font-mono flex items-center gap-2 shadow-lg">
        <span className="text-white/60">INDEX</span>
        <span className="font-bold text-white">
          {String(currentIndex + 1).padStart(2, "0")} / {totalCount}
        </span>
      </div>
    </>
  );
}
