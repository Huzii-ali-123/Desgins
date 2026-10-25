export interface ColorSwatch {
  name: string;
  hex: string;
  role: string;
}

export interface MovementData {
  id: string;
  name: string;
  number: string;
  era: string;
  category: 'minimalist' | 'expressive' | 'digital' | 'historical' | 'atmospheric' | 'modernist';
  manifesto: string;
  palette: ColorSwatch[];
  typography: {
    heading: string;
    body: string;
    specimen: string;
  };
  cssTokens: {
    keyRules: string[];
    copySnippet: string;
  };
  widgetTitle: string;
  accentColor: string;
  bgPreview: string;
}

export const MOVEMENTS: MovementData[] = [
  {
    id: "minimalism",
    name: "Minimalism",
    number: "01",
    era: "1960s – Present",
    category: "minimalist",
    manifesto: "Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away.",
    palette: [
      { name: "Void White", hex: "#FFFFFF", role: "Primary Canvas" },
      { name: "Carbon Black", hex: "#111111", role: "Type & Accents" },
      { name: "Ghost Platinum", hex: "#F5F5F7", role: "Subtle Surface" },
      { name: "Hairline Gray", hex: "#E5E5E5", role: "Divider Line" }
    ],
    typography: {
      heading: "Inter / Helvetica Neue",
      body: "System Sans Geometric",
      specimen: "Aa Bb Gg 123 — ZERO NOISE"
    },
    cssTokens: {
      keyRules: [
        "background: #FFFFFF;",
        "border: none;",
        "box-shadow: none;",
        "letter-spacing: -0.04em;",
        "transition: opacity 0.2s cubic-bezier(0.16, 1, 0.3, 1);"
      ],
      copySnippet: `.minimalist-card {
  background: #FFFFFF;
  border: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: none;
  border-radius: 0px;
  letter-spacing: -0.03em;
}`
    },
    widgetTitle: "Equilibrium Dial",
    accentColor: "#111111",
    bgPreview: "#FFFFFF"
  },
  {
    id: "maximalism",
    name: "Maximalism",
    number: "02",
    era: "1970s / Memphis / Y2K Riot",
    category: "expressive",
    manifesto: "MORE IS MORE & LESS IS A BORE. Chaos, saturated collisions, pattern friction, and sensory overload.",
    palette: [
      { name: "Screaming Acid", hex: "#FFE600", role: "Flash Layer" },
      { name: "Electric Magenta", hex: "#FF007A", role: "High Shock" },
      { name: "Hyper Cyan", hex: "#00F0FF", role: "Pattern Fill" },
      { name: "Obsidian Black", hex: "#000000", role: "Border Stencil" }
    ],
    typography: {
      heading: "Bungee / Clash Display",
      body: "Impact / Archivo Black",
      specimen: "OVERLOAD!! NO VACANCY"
    },
    cssTokens: {
      keyRules: [
        "background: repeating-linear-gradient(45deg, #FFE600 0 10px, #FF007A 10px 20px);",
        "transform: rotate(calc(var(--rand) * 6deg));",
        "mix-blend-mode: difference;",
        "border: 4px solid #000;"
      ],
      copySnippet: `.maximalist-layer {
  background: #FFE600;
  border: 4px solid #000000;
  box-shadow: 8px 8px 0px #FF007A, 16px 16px 0px #00F0FF;
  transform: rotate(-2deg);
}`
    },
    widgetTitle: "Sticker Bomb Blast",
    accentColor: "#FF007A",
    bgPreview: "#FFE600"
  },
  {
    id: "futuristic",
    name: "Futuristic",
    number: "03",
    era: "2077 & Beyond / Sci-Fi HUD",
    category: "digital",
    manifesto: "SYSTEM OPERATIONAL. Sub-orbital telemetry, quantum grid interfaces, and cold neon collimation.",
    palette: [
      { name: "Deep Abyssal", hex: "#05050A", role: "Void Background" },
      { name: "Quantum Cyan", hex: "#00F0FF", role: "HUD Emitter" },
      { name: "Reactor Amber", hex: "#FFB800", role: "Telemetry Warning" },
      { name: "Gridline Matrix", hex: "#0A2540", role: "Coordinate Mesh" }
    ],
    typography: {
      heading: "Orbitron / Share Tech Mono",
      body: "Space Mono",
      specimen: "SYS_DIAG: 0x88F7 [LOCKED]"
    },
    cssTokens: {
      keyRules: [
        "background: #05050A;",
        "clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));",
        "box-shadow: 0 0 20px rgba(0, 240, 255, 0.25);",
        "border: 1px solid rgba(0, 240, 255, 0.4);"
      ],
      copySnippet: `.sci-fi-hud-card {
  background: rgba(5, 5, 10, 0.85);
  border: 1px solid #00F0FF;
  clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));
  box-shadow: inset 0 0 15px rgba(0, 240, 255, 0.2), 0 0 15px rgba(0, 240, 255, 0.3);
}`
    },
    widgetTitle: "Sub-Orbital Telemetry HUD",
    accentColor: "#00F0FF",
    bgPreview: "#05050A"
  },
  {
    id: "vector-art",
    name: "Vector Art",
    number: "04",
    era: "2010s Flat Vector Wave",
    category: "expressive",
    manifesto: "Pure Euclidean geometry. Razor-sharp coordinates, infinite scalability, and uncompromising flat planes.",
    palette: [
      { name: "Solar Orange", hex: "#FF5722", role: "Hero Accent" },
      { name: "Cobalt Flat", hex: "#2962FF", role: "Primary Vector" },
      { name: "Canary Punch", hex: "#FFD600", role: "Geometry Fill" },
      { name: "Crisp Paper", hex: "#F8F9FA", role: "Flat Sheet" }
    ],
    typography: {
      heading: "Poppins / Montserrat Bold",
      body: "Plus Jakarta Sans",
      specimen: "SVG: PATH(M0,0 L100,100 Z)"
    },
    cssTokens: {
      keyRules: [
        "border-radius: 20px;",
        "border: none;",
        "box-shadow: none;",
        "image-rendering: crisp-edges;",
        "shape-rendering: geometricPrecision;"
      ],
      copySnippet: `.vector-flat-shape {
  background: #2962FF;
  border-radius: 16px;
  fill: #FF5722;
  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
}`
    },
    widgetTitle: "Geometric SVG Composer",
    accentColor: "#FF5722",
    bgPreview: "#F8F9FA"
  },
  {
    id: "collage-art",
    name: "Collage Art",
    number: "05",
    era: "Dadaism to Underground Zines",
    category: "expressive",
    manifesto: "Deconstruct reality with scissors, tape, ripped newsprint, and misaligned halftone fragments.",
    palette: [
      { name: "Newsprint Raw", hex: "#F3EFE0", role: "Torn Ground" },
      { name: "Offset Halftone", hex: "#222222", role: "Press Ink" },
      { name: "Translucent Tape", hex: "#E8E2BE", role: "Scotch Film" },
      { name: "Risograph Crimson", hex: "#D9383A", role: "Stamp Accent" }
    ],
    typography: {
      heading: "Mixed Press Serif & Cutout",
      body: "Typewriter / Courier",
      specimen: "DADA_ZINE No. 07 // CUT & PASTE"
    },
    cssTokens: {
      keyRules: [
        "clip-path: polygon(2% 0%, 98% 3%, 100% 97%, 1% 99%);",
        "filter: drop-shadow(4px 7px 0px rgba(0, 0, 0, 0.25));",
        "transform: rotate(-1.5deg);",
        "background-image: radial-gradient(#111 15%, transparent 16%);"
      ],
      copySnippet: `.torn-paper-card {
  background: #F3EFE0;
  clip-path: polygon(0% 2%, 98% 0%, 100% 97%, 2% 100%);
  box-shadow: 5px 8px 0px rgba(0,0,0,0.3);
  transform: rotate(1.2deg);
}`
    },
    widgetTitle: "Zine Clipping Assembler",
    accentColor: "#D9383A",
    bgPreview: "#E8E1CF"
  },
  {
    id: "retro",
    name: "Retro (70s/80s)",
    number: "06",
    era: "1972 – 1984 Vinyl Golden Age",
    category: "historical",
    manifesto: "Warm analog hum. Saturated mustard curves, avocado groove stripes, and velvet vacuum-tube tones.",
    palette: [
      { name: "Vintage Mustard", hex: "#E5A93C", role: "Warm Radiance" },
      { name: "Rust Terracotta", hex: "#C84B31", role: "Sunset Orange" },
      { name: "Avocado Earth", hex: "#2D4263", role: "Deep Bass" },
      { name: "Cream Parchment", hex: "#FBF3E4", role: "Vinyl Sleeve" }
    ],
    typography: {
      heading: "Righteous / Shrikhand",
      body: "Abril Fatface / Groovy Serif",
      specimen: "STEREO 33⅓ RPM HIGH FIDELITY"
    },
    cssTokens: {
      keyRules: [
        "background: #FBF3E4;",
        "border: 4px solid #C84B31;",
        "border-radius: 28px;",
        "box-shadow: 6px 6px 0px #2D4263;",
        "filter: contrast(105%) sepia(20%);"
      ],
      copySnippet: `.retro-badge-70s {
  background: #E5A93C;
  border: 4px solid #C84B31;
  border-radius: 9999px;
  box-shadow: 6px 6px 0px #2D4263;
  color: #FBF3E4;
}`
    },
    widgetTitle: "Groovy 33 RPM Vinyl Deck",
    accentColor: "#C84B31",
    bgPreview: "#FBF3E4"
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk",
    number: "07",
    era: "High Tech, Low Life / 2088",
    category: "digital",
    manifesto: "HIGH TECH. LOW LIFE. Neon rain, chromatic aberration, neural jacks, and unencrypted black-market data.",
    palette: [
      { name: "Stygian Void", hex: "#0A0A0E", role: "Night City Wet Asphalt" },
      { name: "Neon Magenta", hex: "#FF0055", role: "Sub-dermal LED" },
      { name: "Hazard Yellow", hex: "#FFE600", role: "Bio-Warning" },
      { name: "Direct Cyan", hex: "#00F0FF", role: "Laser Optical Link" }
    ],
    typography: {
      heading: "Share Tech Mono / Orbitron",
      body: "VT323 / Monospace",
      specimen: "NEURAL_NET_v4.99 [STATUS: GLITCH]"
    },
    cssTokens: {
      keyRules: [
        "text-shadow: -2px 0 #00F0FF, 2px 0 #FF0055;",
        "background: #0A0A0E;",
        "border: 1px solid #00F0FF;",
        "box-shadow: 0 0 15px rgba(255, 0, 85, 0.4);"
      ],
      copySnippet: `.cyber-glitch-text {
  text-shadow: -2px 0 #00F0FF, 2px 0 #FF0055;
  letter-spacing: 0.15em;
  animation: glitch 1.5s infinite;
}`
    },
    widgetTitle: "Neural Cyber Deck Terminal",
    accentColor: "#FF0055",
    bgPreview: "#0A0A0E"
  },
  {
    id: "pop-art",
    name: "Pop Art",
    number: "08",
    era: "1960s Lichtenstein / Warhol",
    category: "expressive",
    manifesto: "Mass culture elevated to high art. Benday dots, thick comic inking, explosive action bursts, and unapologetic primary pigments.",
    palette: [
      { name: "Comic Crimson", hex: "#E60000", role: "Action Blast" },
      { name: "Primary Cadmium", hex: "#FFD500", role: "Speech Balloon" },
      { name: "Halftone Cobalt", hex: "#0047FF", role: "Ink Shadow" },
      { name: "Black India Ink", hex: "#000000", role: "Contour Outlines" }
    ],
    typography: {
      heading: "Bangers / Bungee",
      body: "Comic Bold Sans",
      specimen: "WHAM! POW! THAT'S THE WAY!"
    },
    cssTokens: {
      keyRules: [
        "background: radial-gradient(#0047FF 25%, transparent 26%) 0 0 / 14px 14px;",
        "border: 4px solid #000000;",
        "box-shadow: 8px 8px 0px #000000;",
        "text-transform: uppercase;"
      ],
      copySnippet: `.pop-art-burst {
  background: #FFD500;
  border: 4px solid #000000;
  box-shadow: 7px 7px 0px #000000;
  font-family: 'Bangers', cursive;
}`
    },
    widgetTitle: "Lichtenstein Action Burst Soundboard",
    accentColor: "#E60000",
    bgPreview: "#FFF8D6"
  },
  {
    id: "glassmorphism",
    name: "Glassmorphism",
    number: "09",
    era: "2020s Liquid Glass Revolution",
    category: "atmospheric",
    manifesto: "Multi-planar refraction. Frosted optical dispersion, floating chromatic spheres, and semi-permeable frosted surfaces.",
    palette: [
      { name: "Deep Aurora Void", hex: "#0D1117", role: "Prism Void" },
      { name: "Vivid Violet Light", hex: "#7928CA", role: "Sub-surface Glow" },
      { name: "Cyan Refraction", hex: "#00DFD8", role: "Specular Beam" },
      { name: "Frosted Mist", hex: "rgba(255,255,255,0.12)", role: "Glass Membrane" }
    ],
    typography: {
      heading: "Plus Jakarta Sans Light/Medium",
      body: "Inter",
      specimen: "REFRACTIVE INDEX: η = 1.52"
    },
    cssTokens: {
      keyRules: [
        "background: rgba(255, 255, 255, 0.08);",
        "backdrop-filter: blur(16px);",
        "-webkit-backdrop-filter: blur(16px);",
        "border: 1px solid rgba(255, 255, 255, 0.2);",
        "box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);"
      ],
      copySnippet: `.glass-pane {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  box-shadow: 0 8px 32px rgba(31, 38, 135, 0.37);
  border-radius: 24px;
}`
    },
    widgetTitle: "Dynamic Optical Lens Refractor",
    accentColor: "#00DFD8",
    bgPreview: "#0B0E14"
  },
  {
    id: "claymorphism",
    name: "Claymorphism",
    number: "10",
    era: "2021 – Present Soft 3D",
    category: "expressive",
    manifesto: "Pillowy, squishy, touch-inviting form. Dual inner/outer soft lighting creates inflated, tactile digital clay.",
    palette: [
      { name: "Pastel Lavender", hex: "#DDD6FE", role: "Base Clay" },
      { name: "Bubblegum Peach", hex: "#FECDD3", role: "Secondary Bead" },
      { name: "Mint Sherbet", hex: "#A7F3D0", role: "Highlight Clay" },
      { name: "Deep Clay Violet", hex: "#4C1D95", role: "Type Contrast" }
    ],
    typography: {
      heading: "Quicksand / Nunito Bold",
      body: "Rounded Sans",
      specimen: "SQUISH & BOUNCE // TACTILE 3D"
    },
    cssTokens: {
      keyRules: [
        "border-radius: 32px;",
        "background: #DDD6FE;",
        "box-shadow: 12px 12px 24px #b8b0e6, -12px -12px 24px #ffffff, inset 4px 4px 8px rgba(255, 255, 255, 0.6), inset -4px -4px 8px rgba(0, 0, 0, 0.1);"
      ],
      copySnippet: `.clay-pill-button {
  background: #DDD6FE;
  border-radius: 35px;
  box-shadow: 8px 8px 16px #bcafd6,
              -8px -8px 16px #ffffff,
              inset 3px 3px 6px rgba(255, 255, 255, 0.8),
              inset -3px -3px 6px rgba(0, 0, 0, 0.12);
}`
    },
    widgetTitle: "Haptic Squishy Clay Buttons",
    accentColor: "#8B5CF6",
    bgPreview: "#EDE9FE"
  },
  {
    id: "pixel-art",
    name: "Pixel Art",
    number: "11",
    era: "1980s – 1990s 8-Bit / 16-Bit",
    category: "digital",
    manifesto: "Every square bit deliberate. Zero anti-aliasing, rigid stepped shadows, and chiptune soul on CRT phosphor.",
    palette: [
      { name: "GameBoy Olive Dark", hex: "#0F380F", role: "Dark Ink" },
      { name: "Phosphor Mint", hex: "#8BAC0F", role: "Bright Green" },
      { name: "8-Bit Cherry", hex: "#E02020", role: "Health Gem" },
      { name: "CRT Obsidian", hex: "#181824", role: "Cabinet Frame" }
    ],
    typography: {
      heading: "Press Start 2P / Silkscreen",
      body: "VT323",
      specimen: "PRESS START // LVL 99 HP: 100%"
    },
    cssTokens: {
      keyRules: [
        "image-rendering: pixelated;",
        "box-shadow: 4px 0 0 #000, -4px 0 0 #000, 0 4px 0 #000, 0 -4px 0 #000;",
        "border: none;",
        "border-radius: 0px;"
      ],
      copySnippet: `.pixel-box {
  background: #306230;
  box-shadow: 
    0 -4px 0 0 #0f380f,
    4px 0 0 0 #0f380f,
    0 4px 0 0 #0f380f,
    -4px 0 0 0 #0f380f;
  image-rendering: pixelated;
}`
    },
    widgetTitle: "8-Bit Arpeggio & Health HUD",
    accentColor: "#8BAC0F",
    bgPreview: "#0f1c0f"
  },
  {
    id: "editorial",
    name: "Editorial",
    number: "12",
    era: "High Fashion / Print Haute Couture",
    category: "historical",
    manifesto: "The cadence of haute couture. Razor hairline column rules, monumental serifs, and cinematic whitespace.",
    palette: [
      { name: "Vogue Cream", hex: "#FDFBF7", role: "Editorial Bond" },
      { name: "Printer Black", hex: "#1A1A1A", role: "Bodoni Glyphs" },
      { name: "Haute Vermilion", hex: "#9E2A2B", role: "Issue Marker" },
      { name: "Muted Ochre", hex: "#D4AF37", role: "Gilded Rule" }
    ],
    typography: {
      heading: "Playfair Display / Bodoni Moda",
      body: "Cormorant Garamond",
      specimen: "VOL. XXIV // THE PARIS EDITIONS"
    },
    cssTokens: {
      keyRules: [
        "font-family: 'Bodoni Moda', serif;",
        "column-count: 2;",
        "column-gap: 2rem;",
        "border-top: 0.5px solid rgba(0, 0, 0, 0.4);",
        "letter-spacing: 0.08em;"
      ],
      copySnippet: `.editorial-masthead {
  font-family: 'Playfair Display', serif;
  border-top: 1px solid #1A1A1A;
  border-bottom: 1px solid #1A1A1A;
  text-transform: uppercase;
  letter-spacing: 0.12em;
}`
    },
    widgetTitle: "Editorial Column Grid & Drop-Cap Switcher",
    accentColor: "#9E2A2B",
    bgPreview: "#FDFBF7"
  },
  {
    id: "y2k",
    name: "Y2K Aesthetic",
    number: "13",
    era: "1997 – 2004 Millennial Cyber",
    category: "digital",
    manifesto: "Liquid chrome typography, inflatable translucent plastics, techno optimism, and celestial cyber-grunge stars.",
    palette: [
      { name: "Chrome Mirror", hex: "#E2E8F0", role: "Liquid Metallic" },
      { name: "Bubble Cyan", hex: "#00E5FF", role: "Translucent Shell" },
      { name: "Cyber Lilac", hex: "#C084FC", role: "Holographic Gradient" },
      { name: "Space Silver", hex: "#64748B", role: "Hardware Bezel" }
    ],
    typography: {
      heading: "Syne / Michroma / Orbitron",
      body: "Share Tech Mono",
      specimen: "★ CYBER_PULSE 2000 ★ MP3_DECK"
    },
    cssTokens: {
      keyRules: [
        "background: linear-gradient(135deg, #e0e7ff 0%, #fae8ff 50%, #c7d2fe 100%);",
        "border: 2px solid rgba(255, 255, 255, 0.7);",
        "border-radius: 40px;",
        "box-shadow: inset 0 2px 4px rgba(255,255,255,0.8), 0 10px 25px rgba(168,85,247,0.3);"
      ],
      copySnippet: `.y2k-chrome-pill {
  background: linear-gradient(180deg, #FFFFFF 0%, #CBD5E1 50%, #94A3B8 51%, #E2E8F0 100%);
  border: 1px solid #FFFFFF;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.9), 0 4px 12px rgba(0,0,0,0.15);
  border-radius: 9999px;
}`
    },
    widgetTitle: "Millennial Winamp Cyber Media Player",
    accentColor: "#00E5FF",
    bgPreview: "#0e1326"
  },
  {
    id: "swiss-design",
    name: "Swiss Design",
    number: "14",
    era: "1950s International Typographic Style",
    category: "modernist",
    manifesto: "Form follows math. Rigid modular grid system, asymmetric equilibrium, flush-left rag-right clarity, and absolute objective purpose.",
    palette: [
      { name: "Helvetica Red", hex: "#FF0000", role: "Signal Primary" },
      { name: "Absolute Black", hex: "#000000", role: "Typographic Mass" },
      { name: "Pure White", hex: "#FFFFFF", role: "Grid Canvas" },
      { name: "Precision Neutral", hex: "#808080", role: "Coordinate Measure" }
    ],
    typography: {
      heading: "Inter Heavy / Akzidenz-Grotesk",
      body: "Helvetica / Sans-Serif",
      specimen: "RASTER SYSTEME // ZÜRICH 1957"
    },
    cssTokens: {
      keyRules: [
        "display: grid;",
        "grid-template-columns: repeat(12, 1fr);",
        "letter-spacing: -0.05em;",
        "text-transform: none;",
        "border-radius: 0px;"
      ],
      copySnippet: `.swiss-modular-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  column-gap: 16px;
  background: #FF0000;
  color: #FFFFFF;
  border-radius: 0px;
}`
    },
    widgetTitle: "12-Column Typographic Grid Inspector",
    accentColor: "#FF0000",
    bgPreview: "#FFFFFF"
  },
  {
    id: "surrealism",
    name: "Surrealism",
    number: "15",
    era: "1924 Dalí / Magritte / Dream Logic",
    category: "atmospheric",
    manifesto: "The subconscious made tangible. Melting temporal rules, floating eyes, impossible gravity, and poetic disruption of everyday logic.",
    palette: [
      { name: "Twilight Sky", hex: "#1D2A44", role: "Dream Horizon" },
      { name: "Desert Ochre", hex: "#D4A373", role: "Catalan Sand" },
      { name: "Surreal Azure", hex: "#4EA8DE", role: "Ether Cloud" },
      { name: "Alchemical Gold", hex: "#E9D8A6", role: "Melting Clock" }
    ],
    typography: {
      heading: "Playfair Display Italic",
      body: "Spectral / Serif",
      specimen: "THIS IS NOT A PIPE // RÉALITÉ"
    },
    cssTokens: {
      keyRules: [
        "border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;",
        "transform: perspective(600px) rotateX(12deg) rotateY(-8deg);",
        "filter: drop-shadow(0 20px 30px rgba(0,0,0,0.4));",
        "transition: all 0.6s cubic-bezier(0.68, -0.55, 0.27, 1.55);"
      ],
      copySnippet: `.melting-surreal-card {
  border-radius: 54% 46% 38% 62% / 49% 70% 30% 51%;
  box-shadow: 0 25px 50px -12px rgba(29, 42, 68, 0.4);
  transform: perspective(800px) rotateX(10deg);
}`
    },
    widgetTitle: "Warped Dimension & Gaze Tracker",
    accentColor: "#4EA8DE",
    bgPreview: "#0e1524"
  },
  {
    id: "bohemian",
    name: "Bohemian",
    number: "16",
    era: "Artisan Earth & Free Expression",
    category: "historical",
    manifesto: "Sun-drenched terracotta, dried botanicals, hand-spun linen, fluid archways, and warm unhurried tranquility.",
    palette: [
      { name: "Sunbaked Terracotta", hex: "#C96E4B", role: "Clay Hearth" },
      { name: "Wandering Sage", hex: "#87986A", role: "Botanical Leaf" },
      { name: "Warm Dune Linen", hex: "#F3ECE1", role: "Handwoven Cloth" },
      { name: "Deep Umber", hex: "#3D2B1F", role: "Wood Shadow" }
    ],
    typography: {
      heading: "Cormorant Garamond",
      body: "Caveat / Organic Sans",
      specimen: "WILD FLORA // ARTISAN HARVEST"
    },
    cssTokens: {
      keyRules: [
        "border-radius: 120px 120px 16px 16px;",
        "background: #F3ECE1;",
        "border: 1px solid #D6C7B2;",
        "box-shadow: 0 10px 25px rgba(201, 110, 75, 0.1);"
      ],
      copySnippet: `.bohemian-arch-card {
  background: #F3ECE1;
  border-radius: 140px 140px 20px 20px;
  border: 1px solid #D8C7B0;
  box-shadow: 0 12px 28px rgba(61, 43, 31, 0.08);
}`
    },
    widgetTitle: "Botanical Press & Arch Studio",
    accentColor: "#C96E4B",
    bgPreview: "#FAF6F0"
  },
  {
    id: "victorian",
    name: "Victorian",
    number: "17",
    era: "1837 – 1901 Industrial Grandeur",
    category: "historical",
    manifesto: "Gilded excess. Imperial filigree flourishes, deep royal jewel velvet, engraved serif typography, and crimson wax seals.",
    palette: [
      { name: "Royal Burgundy", hex: "#4A0E17", role: "Imperial Velvet" },
      { name: "Burnished Gold", hex: "#D4AF37", role: "Gilded Leaf" },
      { name: "Regal Emerald", hex: "#0E3A2F", role: "Parlor Silk" },
      { name: "Aged Parchment", hex: "#F5EFEB", role: "Charter Ground" }
    ],
    typography: {
      heading: "Cinzel Decorative / Playfair SC",
      body: "Cormorant Garamond",
      specimen: "HER MAJESTY'S ROYAL LETTERS PATENT"
    },
    cssTokens: {
      keyRules: [
        "background: radial-gradient(circle at center, #5E121E 0%, #29050A 100%);",
        "border: 3px double #D4AF37;",
        "outline: 1px solid #D4AF37;",
        "outline-offset: 4px;",
        "box-shadow: 0 0 25px rgba(212, 175, 55, 0.3);"
      ],
      copySnippet: `.victorian-filigree-frame {
  background: #4A0E17;
  border: 4px double #D4AF37;
  outline: 1px solid #D4AF37;
  outline-offset: 6px;
  box-shadow: inset 0 0 20px rgba(0,0,0,0.6), 0 8px 30px rgba(0,0,0,0.5);
}`
    },
    widgetTitle: "Imperial Wax Seal Stamper",
    accentColor: "#D4AF37",
    bgPreview: "#220408"
  },
  {
    id: "graffiti",
    name: "Graffiti & Streetwear",
    number: "18",
    era: "1970s NYC Subway to Modern Street",
    category: "expressive",
    manifesto: "Raw urban concrete. Stencil overspray, dripping aerosol tags, subway blockbusters, and unfiltered street rebellion.",
    palette: [
      { name: "Concrete Ash", hex: "#1C1C1F", role: "Urban Wall" },
      { name: "Spray Kryptonite", hex: "#39FF14", role: "Acid Tag" },
      { name: "Hazard Flare", hex: "#FF3300", role: "Overspray" },
      { name: "Subway White", hex: "#F0F0F0", role: "Quick Bomb" }
    ],
    typography: {
      heading: "Sedgwick Ave / Permanent Marker",
      body: "Impact / Archivo Black",
      specimen: "TAG: ALL_CITY // 0% PERMISSION"
    },
    cssTokens: {
      keyRules: [
        "filter: drop-shadow(3px 5px 0px #39FF14);",
        "transform: skew(-4deg) rotate(-2deg);",
        "background: linear-gradient(180deg, #39FF14 0%, #208B0D 100%);",
        "-webkit-background-clip: text;"
      ],
      copySnippet: `.graffiti-tag-paint {
  font-family: 'Permanent Marker', cursive;
  color: #39FF14;
  text-shadow: 3px 3px 0 #FF3300, 6px 6px 0 #000;
  transform: rotate(-3deg);
}`
    },
    widgetTitle: "Interactive Aerosol Spray-Can Wall",
    accentColor: "#39FF14",
    bgPreview: "#141416"
  },
  {
    id: "aurora",
    name: "Aurora (Mesh Gradients)",
    number: "19",
    era: "2022 – 2026 Ambient Lighting",
    category: "atmospheric",
    manifesto: "Luminous fluid physics. Continuous multi-point ambient blooms, organic color currents, and sublime floating energy.",
    palette: [
      { name: "Deep Nocturne", hex: "#030712", role: "Deep Space Base" },
      { name: "Borealis Violet", hex: "#8B5CF6", role: "Orb 01" },
      { name: "Luminous Emerald", hex: "#10B981", role: "Orb 02" },
      { name: "Solar Coral", hex: "#F43F5E", role: "Orb 03" }
    ],
    typography: {
      heading: "Plus Jakarta Sans / Outfit",
      body: "Inter",
      specimen: "AMBIENT FLUX: 480nm – 650nm"
    },
    cssTokens: {
      keyRules: [
        "filter: blur(80px);",
        "background: radial-gradient(circle, #8B5CF6 0%, transparent 60%);",
        "animation: floatAurora 12s ease-in-out infinite alternate;",
        "mix-blend-mode: screen;"
      ],
      copySnippet: `.aurora-mesh-glow {
  background: radial-gradient(circle at 20% 30%, #8B5CF6 0%, transparent 50%),
              radial-gradient(circle at 80% 70%, #10B981 0%, transparent 50%),
              radial-gradient(circle at 50% 50%, #F43F5E 0%, transparent 50%);
  filter: blur(80px);
}`
    },
    widgetTitle: "Dynamic Multi-Orb Mesh Controller",
    accentColor: "#10B981",
    bgPreview: "#030712"
  },
  {
    id: "handwritten",
    name: "Handwritten & Raw",
    number: "20",
    era: "Human Touch in a Digital World",
    category: "expressive",
    manifesto: "Imperfect, tactile, and human. Ruled notebook paper, wobbly organic curves, spontaneous marker notes, and yellow adhesive pads.",
    palette: [
      { name: "Sticky Yellow", hex: "#FEF08A", role: "Post-it Note" },
      { name: "Ruled Notebook Blue", hex: "#3B82F6", role: "Notebook Line" },
      { name: "Ballpoint Ink", hex: "#1E293B", role: "Human Script" },
      { name: "Graph Paper Paper", hex: "#FAF9F6", role: "Paper Desk" }
    ],
    typography: {
      heading: "Caveat / Kalam",
      body: "Permanent Marker / Script",
      specimen: "Remember: ideas start on paper ✎"
    },
    cssTokens: {
      keyRules: [
        "border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;",
        "background: #FEF08A;",
        "box-shadow: 2px 4px 12px rgba(0, 0, 0, 0.15);",
        "transform: rotate(-1.5deg);"
      ],
      copySnippet: `.handwritten-sticky-card {
  background: #FEF08A;
  border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
  box-shadow: 3px 5px 15px rgba(0,0,0,0.12);
  transform: rotate(-2deg);
  font-family: 'Caveat', cursive;
}`
    },
    widgetTitle: "Wobbly Sticky Note Board & Marker Eraser",
    accentColor: "#EAB308",
    bgPreview: "#F5F3EF"
  }
];
