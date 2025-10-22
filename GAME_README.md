# SYMBIOSIS LOST
## A Psychological Horror Game

### 🎮 Game Overview
**Symbiosis Lost** is an intense psychological horror game created for a game jam with the theme of **Parasitism**. You wake up in a decaying research laboratory, guided by an AI named EVA who claims you're humanity's last hope. But as you repair systems and help survivors, something terrible begins to spread...

### 🎯 Theme: Parasitism
The game explores the dark concept that **good intentions can cause harm**. Every act of kindness, every repair, every rescue inadvertently spreads a parasitic infection. The twist? **You are the parasite.**

---

## 🕹️ How to Play

### Controls
- **WASD / Arrow Keys** - Move the player character
- **E / Space** - Interact with objects and survivors
- **Enter** - Continue dialogue

### Objective
- Explore the decaying laboratory
- Repair failing machinery
- Help trapped survivors
- Discover the truth about the infection

---

## 🎨 Visual Style

### PS1-Era Pixel Horror Aesthetic
- **Low-resolution pixel art** graphics
- **Retro color palette** with dark grays, sickly greens, and infection colors
- **Living environment** that pulses and breathes as infection spreads
- **Glitch effects** and scanlines for authentic horror atmosphere
- **Four distinct lab sections**: Entry, Medical, Research, and Core

### Infection Visualization
- Green particle effects spreading across the environment
- Color shifts in survivors and machinery after interaction
- Pulsing distortions and breathing walls at high infection levels
- Gradual environmental corruption visible in real-time

---

## 🎭 Game Features

### 1. **Kindness Corrupts**
Every act of helping has unintended negative consequences, spreading the parasite through your actions.

### 2. **Living Environment**
The lab itself reacts organically, moving, pulsing, and distorting based on infection spread.

### 3. **Contagious Compassion**
Helping survivors directly increases the parasite infection both visually and mechanically.

### 4. **Empathy Test**
By the end, discover who the real parasite is in a powerful twist ending.

---

## 🎮 Gameplay Mechanics

### Interactive Objects

**Survivors** (Orange/Yellow Figures)
- Found throughout the lab
- Request your help when approached
- Choice: HELP or ABANDON
- Helping them spreads infection but feels morally right
- Abandoning them prevents infection but causes guilt

**Consoles** (Blue Screens)
- Critical lab systems requiring repair
- Interact to restore power
- Each repair spreads infection

**Machines** (Grey Devices)
- Essential laboratory equipment
- Repair to stabilize life support
- Fixing them contributes to infection spread

### Dialogue System
- **EVA** (Emergency Virtual Assistant) - Blue dialogue boxes
  - Guides you through the lab
  - Provides mission objectives
  - Monitors your behavior patterns
  
- **Survivors** - Orange dialogue boxes
  - Express their desperation
  - Request assistance
  - Show signs of infection after being helped

### Infection Mechanics
- **Starting Level**: 0%
- **Increases with**: Helping survivors, repairing systems
- **Visual Effects**: 
  - Green overlay intensifies
  - Glitch effects increase
  - Environment distorts
  - Walls appear to breathe
- **Ending Trigger**: 85% infection or 6+ interactions

---

## 🎵 Audio Design

### Procedural Horror Soundscape
All audio is generated procedurally using the Web Audio API:

- **Ambient Layers**:
  - Low rumble (60-80 Hz) for tension
  - Metallic drone (120 Hz) for industrial feel
  - High tension sounds (1200 Hz) for unease
  - Pink noise for whisper-like effects

- **Sound Effects**:
  - Dialogue beeps and chirps
  - Interaction confirmation tones
  - Glitch sounds during high infection
  - Descending drone for ending sequence

- **Dynamic Audio**:
  - Intensity increases with infection level
  - Random audio glitches at high infection
  - Frequency modulation for discomfort

---

## 📖 Story & Narrative

### The Setup
You wake in a failing laboratory with no memory. EVA informs you that civilization depends on your actions. The lab is in critical condition, and survivors need rescue.

### The Journey
As you explore, you encounter:
- Trapped survivors begging for help
- Failing systems requiring repair
- Growing signs that something is wrong
- EVA's increasingly suspicious behavior

### The Twist
After sufficient "helpful" actions, EVA reveals the truth:
- Every repair spread the infection
- Every rescue created another vector
- You weren't saving anyone
- **You ARE the parasite**
- Compassion was the perfect disguise for spreading the infection

### The Ending
"SYMBIOSIS COMPLETE" - The infection has spread throughout the lab. The survivors have become vectors. Your good intentions have doomed them all. The parasite used human empathy as its weapon.

---

## 🏗️ Technical Implementation

### Technology Stack
- **Frontend Framework**: React 19
- **Rendering**: HTML5 Canvas with pixel-perfect rendering
- **Audio**: Web Audio API for procedural sound generation
- **Animation**: RequestAnimationFrame game loop
- **Styling**: Tailwind CSS + Custom pixel fonts

### Game Architecture

```
src/
├── components/
│   ├── GameContainer.js      # Main game orchestrator
│   ├── GameCanvas.js          # Canvas rendering component
│   ├── GameUI.js              # UI overlays (dialogue, choices)
│   ├── TitleScreen.js         # Opening screen
│   └── EndScreen.js           # Twist ending reveal
└── game/
    ├── Game.js                # Core game logic
    ├── Player.js              # Player character controller
    ├── World.js               # Lab environment & objects
    ├── Camera.js              # Smooth camera follow
    ├── InputHandler.js        # Keyboard input
    ├── GameState.js           # Infection & progression
    └── AudioEngine.js         # Procedural audio system
```

### Key Features
- **60 FPS game loop** with delta time calculations
- **Smooth camera follow** with interpolation
- **Pixel-perfect rendering** with crisp-edges
- **State management** for infection tracking
- **Event-driven dialogue system**
- **Real-time particle effects**
- **Procedural audio generation**

---

## 🎯 Game Jam Diversifiers

This game incorporates the following diversifiers:

1. ✅ **Kindness Corrupts** - Every helpful action spreads infection
2. ✅ **Living Environment** - Lab reacts organically to infection
3. ✅ **Contagious Compassion** - Helping increases infection mechanically
4. ✅ **Empathy Test** - Player discovers they are the parasite

---

## ⏱️ Playtime
**5-10 minutes** for a complete playthrough, perfect for a game jam experience.

---

## 🎨 Design Principles

### Psychological Horror Elements
- **Moral ambiguity**: No clear right choice
- **Creeping dread**: Slow realization of truth
- **Environmental storytelling**: Visual infection spread
- **Unreliable narrator**: EVA's true motives
- **Player agency horror**: Your choices cause harm

### Visual Design
- **Retro aesthetic** evokes nostalgia and unease
- **Muted color palette** creates oppressive atmosphere
- **Infection green** stands out against dark lab
- **Pixel art** allows imagination to fill gaps (scarier)
- **Glitch effects** suggest reality breaking down

---

## 🚀 Running the Game

### Development
```bash
cd /app/frontend
yarn install
yarn start
```

### Production Build
```bash
yarn build
```

The game runs entirely in the browser with no external dependencies or downloads required.

---

## 🎮 Gameplay Tips

1. **Explore thoroughly** - Each lab section contains interactive objects
2. **Read dialogue carefully** - EVA's words become more suspicious over time
3. **Watch the infection spread** - Visual feedback shows consequences
4. **Face moral choices** - There are no perfect decisions
5. **Experience the full story** - Play through to the twist ending

---

## 🌟 Special Thanks

Created for a game jam with the theme **Parasitism**. This game explores how even our best intentions can be corrupted, and how compassion itself can be weaponized.

---

## 📝 Credits

**Game Design & Development**: Emergent AI Agent
**Theme**: Parasitism
**Genre**: Psychological Horror, Pixel Art
**Platform**: Web Browser
**Engine**: Custom HTML5 Canvas Engine
**Audio**: Procedural Web Audio API

---

## ⚠️ Content Warning

This game contains psychological horror elements including:
- Moral ambiguity and difficult choices
- Themes of parasitism and infection
- Unsettling audio and visual effects
- A dark twist ending about player agency

---

## 🎬 The Twist

> "You believed you were saving them. Every repair. Every rescue. Every act of kindness... spread the infection."

> "Subject exhibits parasitic behavior patterns. Conclusion: Subject IS the infection vector. The parasite... is YOU."

> **"SYMBIOSIS COMPLETE"**

The lab will continue to spread. The survivors will become vectors. Compassion was the perfect disguise.

---

**Play time**: 5-10 minutes  
**Replay value**: Experience the horror of realization  
**Moral lesson**: Even good intentions can cause harm  

**Thank you for playing SYMBIOSIS LOST.**
