"use client";

import React from "react";

export default function SvgFilters() {
  return (
    <svg aria-hidden="true" className="sr-only fixed pointer-events-none w-0 h-0">
      <defs>
        {/* Analog Film Grain Filter */}
        <filter id="analog-grain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.75"
            numOctaves="3"
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.14 0"
            result="coloredNoise"
          />
          <feComposite in="SourceGraphic" in2="coloredNoise" operator="over" />
        </filter>

        {/* Torn Paper Roughness */}
        <filter id="paper-edge-roughness">
          <feTurbulence
            type="turbulence"
            baseFrequency="0.05"
            numOctaves="2"
            result="turb"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="turb"
            scale="4"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* Y2K Starburst Badge Path */}
        <g id="y2k-starburst">
          <path
            d="M50 0 C50 30 70 50 100 50 C70 50 50 70 50 100 C50 70 30 50 0 50 C30 50 50 30 50 0 Z"
            fill="currentColor"
          />
        </g>
      </defs>
    </svg>
  );
}
