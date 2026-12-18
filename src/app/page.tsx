"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MOVEMENTS } from "@/data/movementsData";
import { MOVEMENT_COMPONENTS } from "@/components/movements";
import FloatingDock from "@/components/Navigation/FloatingDock";
import TokenInspector from "@/components/Navigation/TokenInspector";
import StageControls from "@/components/Navigation/StageControls";
import SvgFilters from "@/components/shared/SvgFilters";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"stage" | "feed">("stage");
  const [copiedSpecsIndex, setCopiedSpecsIndex] = useState<number | null>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleCopySpecs = async (index: number) => {
    const movement = MOVEMENTS[index];
    const text = [
      movement.name,
      `${movement.number} // SPECIFICATION`,
      movement.era,
      `“${movement.manifesto}”`,
      "COLOR PALETTE",
      ...movement.palette.map((color) => `${color.name}: ${color.hex} — ${color.role}`),
      "TYPOGRAPHY PAIRING",
      `HEADING: ${movement.typography.heading}`,
      `BODY: ${movement.typography.body}`,
      movement.typography.specimen,
      "CORE CSS RULES",
      ...movement.cssTokens.keyRules,
      "DROP-IN CSS SNIPPET",
      movement.cssTokens.copySnippet,
      movement.widgetTitle,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopiedSpecsIndex(index);
    window.setTimeout(() => {
      setCopiedSpecsIndex((current) => (current === index ? null : current));
    }, 2000);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % MOVEMENTS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + MOVEMENTS.length) % MOVEMENTS.length);
  };

  const handleSelectMovement = (index: number) => {
    setCurrentIndex(index);
    if (viewMode === "feed" && sectionRefs.current[index]) {
      sectionRefs.current[index]?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleToggleViewMode = () => {
    setViewMode((prev) => (prev === "stage" ? "feed" : "stage"));
  };

  // IntersectionObserver for Feed Mode to track active section
  useEffect(() => {
    if (viewMode !== "feed") return;

    const observers: IntersectionObserver[] = [];
    sectionRefs.current.forEach((ref, index) => {
      if (!ref) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
              setCurrentIndex(index);
            }
          });
        },
        { threshold: [0.4, 0.7] }
      );
      observer.observe(ref);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [viewMode]);

  const ActiveComponent = MOVEMENT_COMPONENTS[currentIndex];
  const activeMovementData = MOVEMENTS[currentIndex];

  return (
    <main className="relative min-h-screen w-full bg-black">
      {/* Hidden SVG Filters available globally */}
      <SvgFilters />

      {/* View Mode 1: Stage Mode (Focused Single Canvas Presentation) */}
      {viewMode === "stage" ? (
        <div className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full min-h-screen flex flex-col justify-center"
            >
              <ActiveComponent onOpenInspector={() => setIsInspectorOpen(true)} />
              <button
                onClick={() => handleCopySpecs(currentIndex)}
                className="absolute right-4 bottom-4 z-20 rounded bg-black/80 px-2.5 py-1 text-[11px] font-medium text-white/90 border border-white/30"
              >
                {copiedSpecsIndex === currentIndex ? "Copied!" : "Copy Specs"}
              </button>
            </motion.div>
          </AnimatePresence>

          {/* Stage Left/Right Buttons and Keyboard Navigation */}
          <StageControls
            currentIndex={currentIndex}
            totalCount={MOVEMENTS.length}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        </div>
      ) : (
        /* View Mode 2: Continuous Feed Mode (Self-Skinning Vertical Scroll) */
        <div className="w-full flex flex-col">
          {MOVEMENT_COMPONENTS.map((Comp, idx) => (
            <div
              key={idx}
              ref={(el) => {
                sectionRefs.current[idx] = el;
              }}
              id={`movement-${idx}`}
              className="w-full min-h-screen relative border-b border-black/20"
            >
              <Comp onOpenInspector={() => setIsInspectorOpen(true)} />
              <button
                onClick={() => handleCopySpecs(idx)}
                className="absolute right-4 bottom-4 z-20 rounded bg-black/80 px-2.5 py-1 text-[11px] font-medium text-white/90 border border-white/30"
              >
                {copiedSpecsIndex === idx ? "Copied!" : "Copy Specs"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Persistent Floating Navigation Dock */}
      <FloatingDock
        currentMovementIndex={currentIndex}
        onSelectMovement={handleSelectMovement}
        onOpenInspector={() => setIsInspectorOpen(true)}
        viewMode={viewMode}
        onToggleViewMode={handleToggleViewMode}
      />

      {/* Slide-over Design Token & CSS Snippet Inspector */}
      <TokenInspector
        isOpen={isInspectorOpen}
        onClose={() => setIsInspectorOpen(false)}
        movement={activeMovementData}
      />
    </main>
  );
}
