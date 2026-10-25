"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/soundFx";
import { PenTool, Plus, Trash2, StickyNote } from "lucide-react";

interface StickyNoteItem {
  id: number;
  text: string;
  rotation: number;
  color: string;
}

export default function Handwritten({ onOpenInspector }: { onOpenInspector?: () => void }) {
  const [notes, setNotes] = useState<StickyNoteItem[]>([
    { id: 1, text: "Design isn't just how it looks — it's how it feels in your hands! ✎", rotation: -2, color: "#FEF08A" },
    { id: 2, text: "Buy ink cartridges, tape & sketchbook", rotation: 3, color: "#FECDD3" },
    { id: 3, text: "Remember to breathe and stay messy :)", rotation: -1.5, color: "#BAE6FD" },
  ]);
  const [inputNote, setInputNote] = useState("");

  const addNote = () => {
    if (!inputNote.trim()) return;
    soundFx.playMarkerScratch();
    const colors = ["#FEF08A", "#FECDD3", "#BAE6FD", "#BBF7D0"];
    const picked = colors[Math.floor(Math.random() * colors.length)];
    const newNote: StickyNoteItem = {
      id: Date.now(),
      text: inputNote,
      rotation: (Math.random() - 0.5) * 6,
      color: picked,
    };
    setNotes((prev) => [...prev, newNote]);
    setInputNote("");
  };

  const removeNote = (id: number) => {
    soundFx.playMarkerScratch();
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-between p-6 sm:p-14 bg-notebook-lines text-[#1E293B] font-handwritten select-none border-t-8 border-b-8 border-[#3B82F6]">
      {/* Red margin line on left */}
      <div className="absolute top-0 bottom-0 left-8 sm:left-14 w-[2px] bg-red-400 opacity-60 pointer-events-none" />

      {/* Top Header */}
      <div className="relative z-10 pl-6 sm:pl-8 flex items-center justify-between border-b-2 border-dashed border-gray-400 pb-4">
        <div className="flex items-center gap-4">
          <span className="px-3 py-1 bg-[#FEF08A] text-[#1E293B] text-xl font-bold wobbly-box border border-yellow-400 shadow-sm transform -rotate-1">
            20 // Handwritten
          </span>
          <span className="text-xl text-gray-600 hidden sm:inline">
            Notebook No. 2026 // Human touch on paper
          </span>
        </div>

        <div className="flex items-center gap-3">
          {onOpenInspector && (
            <button
              onClick={onOpenInspector}
              className="px-4 py-1 text-lg bg-white border-2 border-black wobbly-box hover:bg-yellow-100 shadow-sm active:translate-y-0.5"
            >
              Specs
            </button>
          )}
        </div>
      </div>

      {/* Main Handwritten Content & Sticky Board */}
      <div className="relative z-10 pl-6 sm:pl-8 my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-2 text-lg text-blue-600 font-bold">
            <PenTool className="w-5 h-5" /> Imperfect &amp; Organic
          </div>

          <h1 className="text-6xl sm:text-7xl md:text-8xl font-black text-black leading-none transform -rotate-1">
            Human <br />
            <span className="text-blue-600 underline decoration-wavy decoration-yellow-400">
              Hand.
            </span>
          </h1>

          <p className="text-2xl text-gray-700 max-w-md leading-relaxed">
            Wobbly borders, ruled blue lines, quick pen strokes, and colorful sticky notes. The antidote to digital clinical perfection.
          </p>

          {/* Quick Note Input */}
          <div className="flex gap-2 max-w-md pt-2">
            <input
              type="text"
              placeholder="Write a sticky note..."
              value={inputNote}
              onChange={(e) => setInputNote(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addNote()}
              className="flex-1 px-4 py-2 text-xl bg-white border-2 border-black wobbly-box shadow-sm outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button
              onClick={addNote}
              className="px-4 py-2 bg-[#FEF08A] border-2 border-black wobbly-box text-xl font-bold shadow-sm hover:bg-yellow-300 active:translate-y-0.5 flex items-center gap-1"
            >
              <Plus className="w-5 h-5" /> Pin
            </button>
          </div>
        </div>

        {/* Interactive Sticky Note Bulletin Board */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white/60 border-2 border-dashed border-gray-400 min-h-[380px] sm:min-h-[440px] flex flex-wrap gap-4 items-start content-start relative overflow-hidden">
          {notes.map((note) => (
            <motion.div
              key={note.id}
              drag
              dragConstraints={{ left: -60, right: 60, top: -40, bottom: 40 }}
              whileHover={{ scale: 1.05 }}
              whileDrag={{ scale: 1.1 }}
              onDragStart={() => soundFx.playMarkerScratch()}
              style={{
                backgroundColor: note.color,
                transform: `rotate(${note.rotation}deg)`,
              }}
              className="w-52 p-4 wobbly-box border border-black/20 shadow-md relative cursor-grab active:cursor-grabbing space-y-3"
            >
              {/* Tape strip at top */}
              <div className="w-16 h-4 scotch-tape mx-auto -mt-2 shadow-xs pointer-events-none" />

              <p className="text-xl leading-snug text-gray-800 font-bold">
                {note.text}
              </p>

              <div className="flex justify-between items-center pt-2 border-t border-black/10 text-sm text-gray-500">
                <span className="text-xs font-mono">Sticky #{note.id.toString().slice(-3)}</span>
                <button
                  onClick={() => removeNote(note.id)}
                  className="hover:text-red-600 transition-colors p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer Specs */}
      <div className="relative z-10 pl-6 sm:pl-8 border-t-2 border-dashed border-gray-400 pt-4 flex flex-wrap items-center justify-between gap-4 text-lg text-gray-600">
        <div className="flex items-center gap-6">
          <span>Rule: 28px Ruled Notebook Lines</span>
          <span>Border: Wobbly 255px 15px</span>
        </div>
        <span>Script: Caveat &amp; Kalam</span>
      </div>
    </div>
  );
}
