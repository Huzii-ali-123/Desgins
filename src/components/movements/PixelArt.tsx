"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { Heart, Shield, Sword, Sparkles, Volume2 } from "lucide-react";

export default function PixelArt({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [hp, setHp] = useState(4);
  const [inventoryItem, setInventoryItem] = useState("POTION");
  const maxHp = 5;

  const CHIPTUNE_NOTES = [
    { label: "C", pitch: 0 },
    { label: "E", pitch: 1 },
    { label: "G", pitch: 2 },
    { label: "C+", pitch: 3 },
    { label: "E+", pitch: 4 },
  ];

  const playNote = (pitch: number) => {
    soundFx.playPixelTone(pitch);
  };

  const usePotion = () => {
    soundFx.playPixelTone(3);
    setHp((prev) => Math.min(maxHp, prev + 1));
  };

  const takeDamage = () => {
    soundFx.playPixelTone(0);
    setHp((prev) => Math.max(1, prev - 1));
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-12 bg-[#0F1C0F] text-[#8BAC0F] font-pixel pixelated select-none border-8 border-[#306230]">
      {/* CRT Scanline effect */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: "linear-gradient(rgba(15, 56, 15, 0) 50%, rgba(0, 0, 0, 0.7) 50%)",
          backgroundSize: "100% 4px",
        }}
      />

      {/* Retro 8-bit Header */}
      <div className="relative z-10 flex items-center justify-between pb-4 border-b-4 border-[#306230]">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1.5 bg-[#8BAC0F] text-[#0F380F] text-[10px] sm:text-xs">
            11 // PIXEL ART
          </span>
          <span className="text-[10px] text-[#8BAC0F]/70 hidden sm:inline">
            WORLD: 1-1 // CHIPTUNE HUD
          </span>
        </div>

        <div className="flex items-center gap-3">
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="px-3 py-1.5 text-[10px] sm:text-xs bg-[#306230] text-[#8BAC0F] border-2 border-[#8BAC0F] hover:bg-[#8BAC0F] hover:text-[#0F380F] active:translate-y-1"
            >
              [SPECS]
            </button>
          )}
        </div>
      </div>

      {/* Main 8-bit Quest Canvas */}
      <div className="relative z-10 my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="text-[10px] text-[#E02020] flex items-center gap-2">
            <span>● QUEST ACTIVE</span>
            <span>LVL 99 HERO</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black leading-tight text-[#8BAC0F] drop-shadow-[4px_4px_0_#0F380F]">
            CRISP <br />
            <span className="text-white">8-BIT.</span>
          </h1>

          {/* Dialogue Box */}
          <div className="p-4 bg-[#306230] border-4 border-[#8BAC0F] shadow-[6px_6px_0_#0F380F] space-y-2">
            <div className="text-[10px] text-white">ELDER PIXEL:</div>
            <p className="text-[10px] sm:text-xs leading-relaxed text-[#8BAC0F]">
              &ldquo;No anti-aliasing here, traveler! Every pixel is placed with intent on a rigid grid. Step carefully.&rdquo;
            </p>
          </div>

          {/* Heart Gauge */}
          <div className="space-y-2 pt-2">
            <div className="text-[10px] text-white flex justify-between">
              <span>HP GAUGE:</span>
              <span>{hp}/{maxHp}</span>
            </div>
            <div className="flex gap-2">
              {Array.from({ length: maxHp }).map((_, i) => (
                <div
                  key={i}
                  className={`w-6 h-6 border-2 border-black flex items-center justify-center ${
                    i < hp ? "bg-[#E02020]" : "bg-black/50"
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${i < hp ? "text-white fill-white" : "text-black"}`} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive 8-Bit Chiptune & Inventory Box */}
        <div className="lg:col-span-6 bg-[#0F380F] border-4 border-[#8BAC0F] p-6 shadow-[10px_10px_0_#000] space-y-6">
          <div className="flex items-center justify-between border-b-2 border-[#306230] pb-2 text-[10px]">
            <span className="text-white flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5 text-[#8BAC0F]" /> 8-BIT SYNTHESIZER
            </span>
            <span className="text-[#8BAC0F]">SQUARE WAVE</span>
          </div>

          {/* 5-Key Chiptune Soundboard */}
          <div className="grid grid-cols-5 gap-2">
            {CHIPTUNE_NOTES.map((note) => (
              <button
                key={note.label}
                onClick={() => playNote(note.pitch)}
                className="py-4 bg-[#306230] hover:bg-[#8BAC0F] text-[#8BAC0F] hover:text-[#0F380F] border-2 border-[#8BAC0F] text-xs font-black shadow-[3px_3px_0_#000] active:translate-y-1 active:shadow-none transition-none"
              >
                {note.label}
              </button>
            ))}
          </div>

          {/* Action Triggers */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={usePotion}
              className="flex-1 py-3 text-[10px] bg-[#8BAC0F] text-[#0F380F] font-black border-2 border-white shadow-[4px_4px_0_#000] active:translate-y-1 transition-none flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3 h-3" /> HEAL (+1 HP)
            </button>
            <button
              onClick={takeDamage}
              className="flex-1 py-3 text-[10px] bg-[#E02020] text-white font-black border-2 border-black shadow-[4px_4px_0_#000] active:translate-y-1 transition-none"
            >
              HIT (-1 HP)
            </button>
          </div>

          {/* Retro Inventory Bar */}
          <div className="border-t-2 border-[#306230] pt-4 space-y-2">
            <div className="text-[10px] text-white">INVENTORY SLOTS:</div>
            <div className="grid grid-cols-4 gap-2">
              {["SWORD", "SHIELD", "POTION", "KEY"].map((item) => (
                <div
                  key={item}
                  onClick={() => {
                    soundFx.playPixelTone(2);
                    setInventoryItem(item);
                  }}
                  className={`p-2 text-center text-[9px] border-2 cursor-pointer ${
                    inventoryItem === item
                      ? "border-white bg-[#8BAC0F] text-[#0F380F]"
                      : "border-[#306230] text-[#8BAC0F] bg-[#0F1C0F]"
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Specs */}
      <div className="relative z-10 border-t-4 border-[#306230] pt-4 flex flex-wrap items-center justify-between gap-4 text-[9px] sm:text-[10px] text-[#8BAC0F]/70">
        <div className="flex items-center gap-4">
          <span>PALETTE: GAMEBOY 4-SHADE</span>
          <span>SHADOWS: STEPPED 0-BLUR</span>
        </div>
        <span>RENDER: IMAGE-RENDERING: PIXELATED</span>
      </div>
    </div>
  );
}
