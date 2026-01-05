# Horde Arena WMA – Core Vision & Pillars

**Document Status:** Draft v0.9  
**Scope:** What is the WMA? What are we building?  
**Audience:** Design, Production, Code leads

---

## 🎮 Game Concept (Elevator Pitch)

**Horde Arena** is a **3D vehicle-based horde combat game** inspired by *Brotato*, *Vampire Survivors*, and *Deep Rock Galactic*'s "dwarven teamwork" flavor. Players pilot progressively more powerful vehicles (motorcycle → quad → jeep → experimental truck) through hazardous arenas, fending off mutant hordes while collecting loot, upgrading weapons, and coordinating with co-op partners.

**WMA = Working Minimal Alpha:** Solo or local split-screen co-op. One playable arena. Two vehicle tiers. Four enemy archetypes. Auto-fire + manual weapons. Extraction-based runs.

---

## 🎯 Pillars (Must-Have Identity)

### 1. **Vehicle as Centerpiece**
- The **vehicle is your avatar**, not just a spawn point.
- Vehicle progression is **meta progression** (tier up from Motorcycle → Quad → Jeep → Truck).
- Equipment grid (weapon mods, armor, special gear) grows with vehicle size.
- Vehicle **durability** is distinct from "health" (armor plating can be damaged, repaired).

### 2. **Horde Chaos Over Individual Enemy Threat**
- **Numbers matter:** 50–200 enemies on screen late-game (WMA target: ~100 by extraction).
- Individual enemies are simple: basic AI (chase, attack, dash), no tactical complexity.
- **Threat is density:** Overwhelm through crowd, not clever patterns.
- Inspired by *Vampire Survivors*: progression feels **powerful**, not grindy.

### 3. **Team Synergy (Even in Solo)**
- **Driver vs. Gunner roles** are core (even if same player in solo mode).
- Equipment grid encourages **loadout building** (not just "one best build").
- Special abilities (mods, power-ups, status effects) enable **combo chaining**.
- Local co-op amplifies synergy: one player drives, one manages firepower.

### 4. **Extraction & Limited Runs**
- **Runs are finite:** Extraction point spawns after ~10–15 minutes (configurable).
- Goal: Survive, collect loot, escape.
- Failed extraction = start over (roguelike-lite).
- **No permadeath grind:** Meta progression (between runs) feels rewarding.

### 5. **Accessible Chaos (Mobile-Ready Aesthetic)**
- **Low-poly, stylized, readable:** 3D but optimized for mobile screens.
- Color-coded enemies: quick visual parsing (red = melee, blue = ranged, gold = elite).
- **No 1080p text:** UI scales for PC and mobile.
- VFX are **punchy** not overwrought.

---

## 🎨 Art Direction

### Visual Style

- **Aesthetic:** Low-poly, slightly desaturated sci-fi/wasteland theme.
- **Vehicle Design:** Makeshift, heavily modded (exposed internals, bolt-on armor, mismatched parts).
- **Enemies:** Mutated humanoid fauna (boar brutes, hyena packs, corrupted apes, vulture-things).
- **Environment:** Single WMA arena = scrapyard / ruins / desert (modular, repeating).
- **Color Palette:** Rust, steel, sand; accents = neon ammo/energy (green, orange, electric blue).
- **Inspiration:** Borderlands (tech-west), Mad Max (makeshift), Barotrauma (functional brutality).

---

## 🕹️ Core Gameplay Loop (WMA)

### Step-by-Step Run Flow

1. **Lobby:** Player selects vehicle (Motorcycle or Quad in WMA) + loadout (weapon + 2–4 mods).
2. **Arena Spawns:** Player enters arena. Horde director starts spawning enemies (light at first).
3. **Engage:** Player drives, shoots. Auto-fire weapons track enemies; manual weapons for tactical fire.
4. **Loot Cycle:** Every 30–90 seconds, a wave completes. New enemy types spawn (stronger).
5. **Pickup Phase:** Mid-run, enemy drops appear. Player drives over pickups → instant loot or UI choice (upgrade, new mod).
6. **Extraction Trigger:** After ~12 minutes, extraction point appears on map (waypoint + visual marker).
7. **Exfil:** Player drives to extraction point and holds button to board.
8. **Run Summary:** Loot tallied, meta currency awarded, upgrades purchased.

### Combat Minute-by-Minute (Example Timeline)

| Time | Spawns | Player State | Key Mechanic |
|------|--------|--------------|-------------|
| 0:00–2:00 | Light (10–20) | Orientation | Learn controls, first 2–3 enemy types |
| 2:00–5:00 | Medium (30–50) | Ramping | Start collecting loot, first weapon swap |
| 5:00–8:00 | Heavy (50–80) | Flow state | New elite types appear; combo builds activate |
| 8:00–12:00 | Very Heavy (80–120) | Peak stress | Chaining mods/abilities; extraction point visible |
| 12:00+ | Horde (100+) | Race to exfil | Punch through, reach extraction, leave |

---

## 🚗 Vehicles (WMA & Beyond)

### WMA MVP Vehicles

#### **Motorcycle** (Solo)
- Seats: 1 (Driver only)
- Equipment Slots: 2–3 (main weapon + 1–2 mods)
- Auto-Fire: 1 (e.g., front-mounted gun)
- Manual Weapon: Rider can fire alt weapon (if equipped)
- Speed: High
- Armor: Low
- Difficulty: Medium (nimble but fragile)
- Visual: Sci-fi dirt bike, exposed engine, makeshift armor

#### **Quad/ATV** (Solo or Co-op)
- Seats: 2–3 (Driver + 1 Gunner seat + 1 passenger/equipment)
- Equipment Slots: 4–6
- Auto-Fire: 1–2 (roof turret + side guns, or dual frontal)
- Manual Weapon: Gunner controls main turret (co-op) or Driver (solo)
- Speed: Medium
- Armor: Medium
- Difficulty: Beginner (balanced)
- Visual: Heavy ATV, bolted plating, rotating turret

---

## 👹 Enemy Archetypes (WMA)

### Tier 1: Boar Brute (Melee, Tanky)
- High HP (150–200), Low speed (~2 m/s), Damage low but knockback heavy
- Color: Dark brown/rust

### Tier 2: Hyena Scout (Ranged, Glass)
- Low HP (40–60), High speed (~5 m/s), Medium ranged damage
- Color: Bone white + teal accents

### Tier 3: Vulture Mutant (Ranged air, Evasive)
- Medium HP (80–120), High speed (~4.5 m/s), Medium damage, **can dodge**
- Color: Feathered gray + electric blue

### Tier 4: Ape Thrasher (Melee AoE)
- Very High HP (250–300), Medium speed (~2.5 m/s), High melee damage
- Color: Black fur + red markings

### Elite: Gold Goblin (Rare, Fleeing)
- Tiny, manic, tech-obsessed creature. Flees on sight, collects loot, drops massive reward
- Color: **Bright gold + glowing trim**
- Despawns if not caught within 60 seconds

---

## 📊 Meta Progression (Between Runs)

### Currency & Unlocks

**Scrap** (Common): Earned per run (~50–500), spent on basic upgrades  
**Tech** (Rare): Earned per run (~5–20 from elite drops), spent on advanced mods

**Vehicle Unlock Chain** (Non-linear, WMA: first 2 only):
1. Motorcycle (starting vehicle)
2. Quad (unlock cost: 50 Scrap, 3 runs completed)
3. Jeep (post-MVP: 100 Tech, defeated first Elite boss)
4. Truck (post-MVP: 200 Tech + Jeep fully upgraded)

---

## 🎯 WMA Scope: What's In, What's Out

### ✅ IN WMA MVP

- Solo & local split-screen co-op (2 players max)
- Motorcycle + Quad vehicles
- 4 main enemy archetypes + 1 elite (Gold Goblin)
- 1 arena (scrapyard)
- Auto-fire weapon system + 1 manual weapon type
- Simple equipment grid (slots, drag-drop mockup)
- Extraction-based runs (~12 min each)
- Loot drops, simple upgrades
- Save/meta system (between-run currency)
- Dual localization (DE/EN)

### ❌ OUT OF WMA

- Online multiplayer
- 4-player vehicles with interior walking
- Dynamic arena generation
- Boss encounters (just stronger elites)
- PvP modes
- Mobile port (PC only in WMA)
- Advanced crafting system
- Character customization
- Seasonal events

---

*Approved by: Design Lead | Last Updated: January 2025*