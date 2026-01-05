# Horde Arena - Game Design & Production Documentation
**Project:** Indie Horde-Arena Vehicle Combat Game  
**Engine:** Unity 6 (URP)  
**Target Platforms:** PC (WMA), Android/iOS (Post-MVP)  
**Status:** Pre-Production (Documentation Phase)  
**Last Updated:** January 2025

---

## 📋 Quick Start for Developers

### How to Use This Documentation

1. **Start here:** Read `01_Vision_WMA.md` for game pillars & core loop
2. **Scope definition:** Check `02_MVP_Scope.md` for Must/Should/Could
3. **Tech setup:** Follow `03_TechStack_Unity6_URP.md` for project init
4. **Architecture:** Study `04_Architecture_Modular.md` for systems overview
5. **Implementation:** Use corresponding milestone runbooks in `16_Cursor_Codex_Runbooks.md`

### File Organization

```
Docs/
├── 00_README.md (this file)
├── 01_Vision_WMA.md
├── 02_MVP_Scope.md
├── 03_TechStack_Unity6_URP.md
├── 04_Architecture_Modular.md
├── 05_DataModel_ScriptableObjects.md
├── 06_Vehicles_Equipment.md
├── 07_Enemies_HordeDesign.md
├── 08_HordeDirector_Waves.md
├── 09_Weapons_StatusEffects.md
├── 10_UI_UX.md
├── 11_Save_Meta.md
├── 12_Localization_DE_EN.md
├── 13_AssetStack_FreeFirst.md
├── 14_Licenses_Attribution.md
├── 15_KI_ReplacementPlan.md
├── 16_Cursor_Codex_Runbooks.md
├── 17_Milestones_Checklists.md
└── _data/
    ├── assets.json
    ├── milestones.json
    └── prompts_library.json
```

---

## 🎮 Executive Summary

### MVP Timeline & Feasibility

**Target:** Playable WMA-MVP in **6–8 weeks** (one developer, part-time: ~4–5 days/week)

| Component | Feasibility | Effort | Risk | Free Asset Support |
|-----------|-------------|--------|------|-------------------|
| **Vehicle Controller (Motorcycle + Quad)** | ✅ High | 5–7 days | Low | Good |
| **Arena & Kitbash** | ✅ High | 4–6 days | Low | Excellent |
| **Monster Horde (3–4 archetypes)** | ⚠️ Medium | 8–10 days | Medium | Good |
| **Auto-Fire Weapon System** | ✅ High | 4–5 days | Low | N/A |
| **Equipment Grid UI** | ✅ High | 3–4 days | Low | Good |
| **Horde Director & Spawning** | ✅ High | 5–7 days | Low | N/A |
| **Save/Meta System** | ✅ High | 2–3 days | Low | Good |
| **Localization (DE/EN)** | ✅ High | 2–3 days | Very Low | Good |
| **VFX & Polish** | ✅ High | 4–6 days | Medium | Good |
| **Basic Co-op (Split-Screen)** | ⚠️ Medium | 6–8 days | Medium | Partial |

**Total:** ~44–63 person-days (~6–8 weeks, part-time)

### Biggest Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|-----------|
| **Monster mesh quality** | High | Use low-poly free packs + heavy customization (decals, colorways) |
| **Equipment UI complexity** | Medium | Mockups first, prototype drag-drop early |
| **Mobile port (post-MVP)** | Medium | Design batching + LOD strategy NOW; defer actual port |
| **Audio design** | Low | Use free SFX packs + KI TTS (you handle music) |
| **Localization string management** | Low | Use Unity Localization pkg + automated TTS pipeline |

---

## 📦 Asset Support Overview

### Key Free Asset Sources

- **Vehicles:** [Kenney.nl](https://kenney.nl/) (CC0), Free models from Sketchfab, Quaternius
- **Environments:** Modular kits (Kenney, free Blend/FBX), decal packs
- **Monsters:** Community rigs + custom rigging (Blender, free)
- **UI & Icons:** Kenney icons, Font Awesome, custom stylized icons
- **VFX & Shaders:** Shader Graph (URP), free particle presets
- **Audio:** Freesound.org, OpenGameArt, itch.io SFX packs (all CC0 or CC-BY)
- **Localization:** Unity Localization package + FOSS TTS (Piper, Kokoro)

### Critical Constraint: Monster Rigging

Free humanoid monsters require:
- Either simple rigs (4–6 bones) or quick 2-hand rerig in Blender (1–2 days per archetype)
- OR use simpler silhouettes (less humanoid, more "blob" brutes)
- **Recommendation:** Start with 2–3 simple archetypes; expand design scope with successful rigging pattern

---

## 🏗️ Architecture Pillars

### Vehicle System (Core for WMA → Full Game)

**WMA MVP:**
- Motorcycle: 2 seats (Driver + 1 Equipment slot), minimal auto-fire
- Quad: 3 seats (Driver + 1 Gunner + 1 Equipment slot), dual weapons

**Post-MVP (Local Coop Ready):**
- Jeep: 4 seats (Driver, Gunner, Repair Bot, Weapon Station), inventory management

**Future (4-Player Full Vehicle):**
- Truck: 4 seats + mobile interior (walkable stations: Fuel, Repair, Weapons, Magic, Inventory)

### Equipment Grid & Inventory

**Architecture principle:** All equipment (weapons, mods, power-ups) are **ScriptableObject-based**, hot-swappable

- Motorcycle: 2–3 slots
- Quad: 4–6 slots
- Jeep: 8–12 slots
- Truck: 20+ slots (spatial inventory, drag-drop in interior)

---

## 🎯 Success Criteria

- [x] **Playable MVP** in 6–8 weeks
- [x] **Clean architecture** allows easy asset swaps (Free → KI-generated)
- [x] **Dual-language ready** (DE/EN text + VO infrastructure)
- [x] **Split-screen co-op prototype** working (optional in WMA, core in WMA+)
- [x] **Mobile LOD strategy** documented (not implemented yet)
- [x] **Attribution & licenses** fully tracked (zero surprises on deployment)

---

## 🔗 Navigation Quick Links

| Document | Purpose |
|----------|---------|
| `01_Vision_WMA.md` | Game loop, pillars, aesthetic |
| `02_MVP_Scope.md` | Exactly what's in/out of WMA |
| `03_TechStack_Unity6_URP.md` | Project setup, packages, render settings |
| `04_Architecture_Modular.md` | Systems, classes, data flow |
| `05_DataModel_ScriptableObjects.md` | All SO templates |
| `06_Vehicles_Equipment.md` | **NEW:** Vehicle progression, seats, equipment grid |
| `07_Enemies_HordeDesign.md` | Monster roster, AI archetypes |
| `08_HordeDirector_Waves.md` | Spawning, difficulty curve, elite rules |
| `09_Weapons_StatusEffects.md` | Auto-fire, manual, mods, status effects |
| `10_UI_UX.md` | HUD, equipment grid mockups, co-op split |
| `11_Save_Meta.md` | Save format, meta progression, stats |
| `12_Localization_DE_EN.md` | String tables, TTS pipeline, glossary |
| `13_AssetStack_FreeFirst.md` | All free asset recommendations + alternatives |
| `14_Licenses_Attribution.md` | Full license ledger & attribution |
| `15_KI_ReplacementPlan.md` | Monster design prompts, KI workflow |
| `16_Cursor_Codex_Runbooks.md` | Step-by-step milestone prompts |
| `17_Milestones_Checklists.md` | All tasks, dependencies, effort |

---

## ⚙️ Development Workflow

### Phase 1: Setup (2–3 days)
- [ ] Create Unity 6 URP project
- [ ] Import core free asset packs
- [ ] Set up folder structure & Assembly Definitions
- [ ] Configure project settings (physics, rendering, input)

### Phase 2: Core Vehicle Loop (4–5 days)
- [ ] Motorcycle controller + camera
- [ ] Basic arena + spawners
- [ ] Player input (solo mode)
- [ ] Test playability

### Phase 3: Enemy System (5–7 days)
- [ ] 3–4 monster archetypes (rig, animate, test)
- [ ] Horde director & spawning
- [ ] Basic AI state machine

### Phase 4: Weapons & Combat (4–5 days)
- [ ] Auto-fire weapon system
- [ ] Manual weapon (gunner placeholder)
- [ ] Damage, VFX, sound

### Phase 5: Equipment & Meta (5–6 days)
- [ ] Equipment grid UI
- [ ] Loot system + drops
- [ ] Simple upgrade paths

### Phase 6: Co-op & Polish (6–8 days)
- [ ] Split-screen setup
- [ ] Quad + co-op spawning
- [ ] Localization & final pass

**Total:** 6–8 weeks, iterative QA + polish

---

*Last reviewed: January 2025 | Next review: After Phase 1 setup*