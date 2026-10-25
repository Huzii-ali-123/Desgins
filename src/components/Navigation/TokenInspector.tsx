"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MovementData } from "@/data/movementsData";
import { soundFx } from "@/lib/soundFx";
import { X, Copy, Check, Palette, Type, Code, BookOpen } from "lucide-react";

interface TokenInspectorProps {
  isOpen: boolean;
  onClose: () => void;
  movement: MovementData;
}

export default function TokenInspector({ isOpen, onClose, movement }: TokenInspectorProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedCss, setCopiedCss] = useState(false);

  const copyToClipboard = (text: string, isHex = false) => {
    soundFx.playMinimalTick();
    navigator.clipboard.writeText(text);
    if (isHex) {
      setCopiedHex(text);
      setTimeout(() => setCopiedHex(null), 1800);
    } else {
      setCopiedCss(true);
      setTimeout(() => setCopiedCss(false), 2000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Slide-over Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[480px] bg-[#0E1117] text-white border-l border-white/10 shadow-2xl z-50 flex flex-col justify-between overflow-y-auto p-6 sm:p-8"
          >
            {/* Header */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: movement.accentColor }}
                  />
                  <span className="text-xs font-mono uppercase tracking-widest text-white/50">
                    {movement.number} {"//"} SPECIFICATION
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-white/10 transition-colors text-white/70 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Title & Manifesto */}
              <div className="space-y-2">
                <div className="flex items-baseline justify-between">
                  <h2 className="text-2xl font-bold tracking-tight text-white">
                    {movement.name}
                  </h2>
                  <span className="text-xs font-mono text-white/50">{movement.era}</span>
                </div>
                <blockquote className="border-l-2 border-white/30 pl-3 italic text-xs text-white/70 leading-relaxed font-serif">
                  &ldquo;{movement.manifesto}&rdquo;
                </blockquote>
              </div>

              {/* Color Swatches */}
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center gap-2 text-xs font-mono text-white/60 uppercase">
                  <Palette className="w-3.5 h-3.5" /> COLOR PALETTE (CLICK TO COPY)
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {movement.palette.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => copyToClipboard(color.hex, true)}
                      className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-white/30 hover:bg-white/[0.08] transition-all flex items-center gap-3 text-left group"
                    >
                      <span
                        className="w-7 h-7 rounded-xl border border-white/20 shadow-sm flex-shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-white truncate">
                          {color.name}
                        </div>
                        <div className="text-[10px] font-mono text-white/50 flex items-center gap-1">
                          <span>{color.hex}</span>
                          {copiedHex === color.hex ? (
                            <Check className="w-3 h-3 text-green-400" />
                          ) : (
                            <Copy className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Typography Specimen */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center gap-2 text-xs font-mono text-white/60 uppercase">
                  <Type className="w-3.5 h-3.5" /> TYPOGRAPHY PAIRING
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2">
                  <div className="text-xs font-mono text-white/80">
                    <span className="text-white/40">HEADING: </span>
                    {movement.typography.heading}
                  </div>
                  <div className="text-xs font-mono text-white/80">
                    <span className="text-white/40">BODY: </span>
                    {movement.typography.body}
                  </div>
                  <div className="p-3 rounded-xl bg-black/40 text-sm font-semibold text-white border border-white/5 tracking-wide">
                    {movement.typography.specimen}
                  </div>
                </div>
              </div>

              {/* Core CSS Rules */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between text-xs font-mono text-white/60 uppercase">
                  <span className="flex items-center gap-2">
                    <Code className="w-3.5 h-3.5" /> DROP-IN CSS SNIPPET
                  </span>
                  <button
                    onClick={() => copyToClipboard(movement.cssTokens.copySnippet)}
                    className="flex items-center gap-1 text-[11px] text-white hover:text-green-400 transition-colors"
                  >
                    {copiedCss ? (
                      <>
                        <Check className="w-3 h-3 text-green-400" /> COPIED!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> COPY CSS
                      </>
                    )}
                  </button>
                </div>

                <pre className="p-4 rounded-2xl bg-[#07090E] border border-white/10 text-[11px] font-mono text-green-400 overflow-x-auto leading-relaxed">
                  <code>{movement.cssTokens.copySnippet}</code>
                </pre>
              </div>
            </div>

            {/* Footer */}
            <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/40">
              <span>DESIGN SPEC READY</span>
              <span>20 MOVEMENTS ARCHIVE</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
