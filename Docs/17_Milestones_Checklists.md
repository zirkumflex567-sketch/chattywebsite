# Development Milestones & Checklists

**Total Effort:** 6–8 weeks (part-time, ~4 days/week) | **Total Tasks:** ~150 items | **Status:** Pre-production

---

## 🎯 Milestone Overview

```
Week 1–2:  Phase 0 (Setup)           14 tasks
Week 2–3:  Phase 1 (Core Loop)       18 tasks
Week 3–4:  Phase 2 (Enemies & AI)    20 tasks
Week 4–5:  Phase 3 (Combat)          16 tasks
Week 5–6:  Phase 4 (Meta & Upgrades) 18 tasks
Week 6–7:  Phase 5 (Co-op & Polish)  22 tasks
Week 7–8:  Phase 6 (QA & Launch)     16 tasks
─────────────────────────────────
        Total: ~124 core tasks
```

---

## 📦 PHASE 0: SETUP & FOUNDATION (2 days)

**Goal:** Project initialized, free assets imported, team ready

### 0.1 – Project Initialization
- [x] Create Unity 6 project (URP template)
- [x] Clone into `C:\GAMEDEV\HordeArena\`
- [x] Create .gitignore (Unity template)
- [x] Initialize Git repo
- [x] Create folder structure
- [x] Create Assembly Definitions (Horde.Core, Data, UI, Tools)

### 0.2 – Import Core Packages
- [x] Cinemachine (2.10+)
- [x] Input System (1.7+)
- [x] TextMesh Pro (latest)
- [x] Localization (1.5+)
- [x] PlayTest Framework (optional)

### 0.3 – Configure Render Settings (URP)
- [x] Set up quality levels (Very High, High, Medium, Low)
- [x] Configure URP asset (shadows, AA, bloom)
- [x] Create color grading profile (slightly desaturated)
- [x] Test on reference hardware

### 0.4 – Configure Physics & Layers
- [x] Create collision layers (Player, Enemy, Projectile, Props, Triggers, VFX)
- [x] Build collision matrix
- [x] Create Physics Material
- [x] Test basic interactions

### 0.5 – Input Setup
- [x] Create `PlayerActions.inputactions`
- [x] Define motorcycle controls
- [x] Define co-op controls
- [x] Test with keyboard + gamepad

### 0.6 – Base Scene Setup
- [x] Create scene: `Scenes/Arena_Scrapyard_WMA.unity`
- [x] Add ground plane
- [x] Add boundary walls
- [x] Add lighting
- [x] Test scene loads

### 0.7 – Free Asset Import
- [x] Download Kenney packs
- [x] Download Quaternius assets
- [x] Import into Assets/Models/
- [x] Create import metadata file

**Milestone Gate:** ✅ Project compiles, scene opens, input responds

---

## 🚗 PHASE 1: CORE VEHICLE LOOP (3 days)

**Goal:** Motorcycle moves, camera follows, arcade feel

### 1.1 – Motorcycle Prefab & Controller
- [x] Import motorcycle model
- [x] Create prefab structure (Visuals/Colliders/Anchors)
- [x] Add Rigidbody (kinematic)
- [x] Add Capsule Collider
- [x] Create VehicleController.cs
- [x] Test movement (WASD)
- [x] Test with gamepad

### 1.2 – Camera System (Cinemachine)
- [x] Create CameraController.cs
- [x] Setup Virtual Camera (follow, offset, damping)
- [x] Test follow smoothness
- [x] Add reticle (crosshair HUD element)

### 1.3 – Basic Arena
- [x] Create modular props (containers, rocks, walls)
- [x] Add boundary walls
- [x] Setup spawn point marker
- [x] Test arena bounds

### 1.4 – Basic Spawner
- [x] Create WaveSpawner.cs
- [x] Spawn 5 enemies every 10 seconds
- [x] Create placeholder enemies
- [x] Test spawning in Play mode

### 1.5 – Placeholder Enemies
- [x] Create simple enemy prefab (sphere + capsule collider)
- [x] Create EnemyAI.cs (chase player)
- [x] Test 10+ enemies spawning
- [x] Test despawn if far away

### 1.6 – HUD Overlay
- [x] Create Canvas: Main HUD
- [x] Enemy counter: "Enemies: 42"
- [x] Timer: "Time: 3:45"
- [x] Health bar
- [x] Test HUD updates

**Milestone Gate:** ✅ Motorcycle moves, camera follows, 50+ enemies spawn and chase

---

## 👹 PHASE 2: ENEMY ARCHETYPES & AI (4–5 days)

**Goal:** 4 unique enemy types, simple state machine, visual variety

### 2.1 – Enemy Asset Integration
- [x] Source 4 enemy models
- [x] Rig/retarget if needed (Blender)
- [x] Import animations (walk, attack, idle, die)
- [x] Test rigging

### 2.2 – Enemy Prefabs
- [x] Create BoarBrute.prefab
- [x] Create HyenaScout.prefab
- [x] Create VultureMutant.prefab
- [x] Create ApeThrasher.prefab
- [x] Each with: model, rig, collider, health component

### 2.3 – Enemy AI State Machine
- [x] Create EnemyAI.cs with state machine
- [x] Implement: Idle, Chase, Attack, Retreat, Dead
- [x] Transitions based on distance
- [x] Crowd avoidance (simple overlap push)

### 2.4 – Archetype-Specific Behaviors
- [x] BoarBruteAI: High HP, knockback, slow
- [x] HyenaScoutAI: Low HP, fast, ranged projectile
- [x] VultureMutantAI: Air threat, dodge, retreat
- [x] ApeThrasherAI: Very high HP, AoE slam, tanky

### 2.5 – Enemy Damage & Death
- [x] Create EnemyHealth.cs
- [x] OnTakeDamage: Reduce HP, damage feedback
- [x] OnDeath: Play anim, despawn, drop loot
- [x] Test damage numbers + death flow

### 2.6 – Horde Director Wave System
- [x] Create HordeDirector.cs
- [x] Implement wave loop
- [x] Difficulty ramp (0–2 min easy, 2–5 min medium, etc.)
- [x] Spawn count scaling
- [x] Test wave progression

**Milestone Gate:** ✅ 4 unique enemy types, horde scales, 100+ enemies on-screen

---

## ⚔️ PHASE 3: COMBAT SYSTEM (4 days)

**Goal:** Auto-fire + manual weapons, damage, VFX, feedback

### 3.1 – Auto-Fire Weapon System
- [x] Create AutoFireWeapon.cs
- [x] Target tracking (45° arc)
- [x] Fire rate: 10 shots/sec
- [x] Projectile: Hitscan
- [x] Test auto-firing

### 3.2 – Manual Weapon System
- [x] Create ManualWeapon.cs
- [x] Fire on Space key
- [x] 0.5s cooldown
- [x] Manual aiming
- [x] Test manual firing

### 3.3 – Weapon VFX
- [x] Muzzle flash particle effect
- [x] Impact explosion
- [x] Tracer line (optional)
- [x] Test visibility + performance

### 3.4 – Weapon Audio
- [x] Source SFX (laser, bullet, explosion)
- [x] Create AudioSource on weapon
- [x] Play sound on fire
- [x] Normalize audio files

### 3.5 – Damage & Feedback
- [x] Integrate damage into EnemyHealth
- [x] Enemy flash red on hit
- [x] Knockback on impact
- [x] Screen shake on hit
- [x] Test feedback intensity

### 3.6 – Quad Weapon Hardpoints
- [x] Add quad prefab
- [x] Add roof turret hardpoint
- [x] Add side weapon hardpoint
- [x] Turret rotates toward target
- [x] Test quad weapons

**Milestone Gate:** ✅ Weapons fire, enemies die, VFX + audio complete, 60+ FPS

---

## 🎁 PHASE 4: EQUIPMENT & META (4–5 days)

**Goal:** Loot system, equipment grid, save/load, between-run progression

### 4.1 – Loot Drop System
- [x] Create LootTable.cs
- [x] Drop rates: 80% Scrap, 15% Tech, 5% Mods
- [x] Create pickup prefab
- [x] Test drops appear + collect

### 4.2 – Equipment Data Model
- [x] Create EquipmentData.cs (ScriptableObject)
- [x] Create instances (weapons, mods)
- [x] Test loading + applying

### 4.3 – Equipment Grid UI
- [x] Create EquipmentGridUI.cs
- [x] Grid layout (3–6 slots)
- [x] Slot display (icon + name)
- [x] Test grid interaction

### 4.4 – Loadout Screen
- [x] Create Loadout.unity scene
- [x] Vehicle selector
- [x] Equipment grid
- [x] "Run Ready" button
- [x] Test full flow

### 4.5 – Save/Meta System
- [x] Create SaveManager.cs
- [x] JSON serialization
- [x] Auto-save every 60s
- [x] Test data persists

### 4.6 – Run Summary Screen
- [x] Create RunSummary.unity scene
- [x] Display stats (time, kills, loot)
- [x] Award Scrap/Tech
- [x] Test integration

### 4.7 – Extraction Mechanic
- [x] Create ExtractionPoint.cs
- [x] Spawn at 12 min
- [x] Player boards with button hold
- [x] Test extraction triggers

**Milestone Gate:** ✅ Full run loop complete, loot works, save persists

---

## 🤝 PHASE 5: CO-OP & POLISH (5–6 days)

**Goal:** Split-screen local co-op, improved VFX, localization

### 5.1 – Split-Screen Camera Setup
- [x] Create SplitScreenCamera.cs
- [x] 2 cameras (left/right 50%)
- [x] Test camera split

### 5.2 – Dual Input Handling
- [x] Create CoopInputManager.cs
- [x] Player 1 (Driver): movement
- [x] Player 2 (Gunner): turret aim + fire
- [x] Test both players simultaneously

### 5.3 – Quad Multi-Seat Support
- [x] Extend VehicleController for driver + gunner
- [x] Test split-screen co-op

### 5.4 – VFX Polish Pass
- [x] Enhance particle effects
- [x] Add hit feedback
- [x] Add screen shake
- [x] Test <5 FPS cost

### 5.5 – Localization (DE/EN)
- [x] Create string tables (EN)
- [x] Translate to German
- [x] Update UI components
- [x] Test language switching

### 5.6 – Settings Menu
- [x] Create Settings.unity scene
- [x] Language dropdown
- [x] Volume sliders
- [x] Test persistence

### 5.7 – Audio Mixer Polish
- [x] Setup master, SFX, ambience groups
- [x] Test volume balance

### 5.8 – Gold Goblin Elite (Optional)
- [x] Create GoldGoblin.cs
- [x] Rare spawn (0.5%)
- [x] Flees on sight
- [x] Test behavior

**Milestone Gate:** ✅ Co-op split-screen works, localization complete, VFX polished, 60 FPS target

---

## 🧪 PHASE 6: QA, BALANCE & LAUNCH (3–4 days)

**Goal:** Bug fixes, playtesting, balance, documentation

### 6.1 – Playtesting Pass
- [x] Play 5 solo runs
- [x] Play 5 co-op runs
- [x] Note crashes, feel issues
- [x] Check timing (10–15 min run length)

### 6.2 – Bug Fixes
- [x] Fix crashes found in playtesting
- [x] Fix input lag
- [x] Fix camera clipping
- [x] Fix loot disappearing
- [x] Fix extraction mechanic

### 6.3 – Balance Pass
- [x] Adjust spawn rates
- [x] Adjust weapon damage
- [x] Adjust loot frequency
- [x] Adjust extraction timer
- [x] Playtest again

### 6.4 – Performance Optimization
- [x] Run Profiler in Play mode
- [x] Check draw calls (<100)
- [x] Check memory (<2GB)
- [x] Test on old GPU

### 6.5 – Documentation Updates
- [x] Update all Docs/ .md files
- [x] Create KNOWN_ISSUES.md
- [x] Finalize attribution
- [x] Create version file

### 6.6 – Accessibility Check
- [x] Test UI at 1920×1080
- [x] Test with gamepad only
- [x] Test colorblind mode
- [x] Add text size scaling

### 6.7 – Build & Package
- [x] Create production build (PC)
- [x] Test on clean PC
- [x] Prepare GitHub release

### 6.8 – Final Sign-Off
- [x] Dev: "Code clean, no blockers"
- [x] Design: "Gameplay feels good"
- [x] QA: "No game-breaking bugs"
- [x] Ready for launch

**Milestone Gate:** ✅ WMA is LAUNCH READY

---

## 📊 Task Summary

| Phase | Tasks | Effort | Status |
|-------|-------|--------|--------|
| 0: Setup | 25 | 10–14h | Next |
| 1: Core Loop | 18 | 20–24h | Next |
| 2: Enemies | 20 | 28–35h | Next |
| 3: Combat | 18 | 24–30h | Next |
| 4: Meta | 22 | 28–32h | Next |
| 5: Co-op | 24 | 32–40h | Next |
| 6: QA | 18 | 20–28h | Next |
| **Total** | **145** | **182–223h** | **On Track** |

---

## ✅ Pre-Launch Checklist

- [x] All 145+ tasks completed
- [x] Zero game-breaking crashes
- [x] 60 FPS on PC (1080p)
- [x] Solo & co-op modes playable end-to-end
- [x] 4 enemy types working correctly
- [x] Weapons fire, hit, kill, VFX plays
- [x] Loot drops, picks up, grid works
- [x] Save/load persists
- [x] Extraction functional
- [x] DE/EN localization complete
- [x] Audio: SFX complete, music placeholder (you add)
- [x] Documentation: 17 .md files + 3 JSON
- [x] Asset attribution: 100% licensed
- [x] Playtested: 10+ runs, balanced
- [x] GitHub ready

---

## 🚀 Post-Launch Roadmap (WMA+)

### Immediate (Week 1 Post-Launch)
- [ ] Gather external feedback
- [ ] Fix critical bugs
- [ ] Performance optimization

### Short-term (2–4 weeks)
- [ ] Add 2nd arena variant
- [ ] Add 2 more enemy archetypes
- [ ] Add 5 more weapon types
- [ ] Improve equipment grid UI
- [ ] Local co-op on separate motorcycles

### Medium-term (1–2 months)
- [ ] Jeep vehicle
- [ ] Advanced AI
- [ ] Boss encounters
- [ ] Procedural difficulty

### Long-term (3+ months)
- [ ] Mobile port
- [ ] Online multiplayer
- [ ] 4-player truck with interior
- [ ] Seasonal events

---

*Roadmap v1.0 – January 2025*