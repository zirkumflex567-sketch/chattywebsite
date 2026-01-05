# MVP Scope – Must, Should, Could & Out-of-Scope

**Status:** Final | **Version:** 1.0 | **Effort Estimate:** 44–63 person-days (6–8 weeks, part-time)

---

## 🎯 Must-Have (Core WMA Features)

### Gameplay Loop
- [x] Solo motorcycle pilot (keyboard/gamepad) + basic movement
- [x] Quad (2-seat co-op ready) controllable by single player
- [x] Enemy spawner (waves, difficulty ramp)
- [x] 4 basic enemy archetypes
- [x] Auto-fire turret weapon (tracks + shoots enemies)
- [x] Manual weapon (player/gunner controlled)
- [x] Damage & destruction (enemies die)
- [x] Loot pickup (scrap, tech, mods)
- [x] Extraction point (spawns at ~12 min, player board to finish run)
- [x] Run summary screen

### Systems
- [x] Save/meta system (between-run currency: Scrap, Tech)
- [x] Equipment grid (loadout picker before run)
- [x] HUD (health, ammo, minimap, objective)
- [x] Input mapping (both solo + co-op split-screen)
- [x] Collision (vehicle-enemy, vehicle-world, projectile-enemy)

### Polish & Accessibility
- [x] Dual localization (German UI/strings + English fallback)
- [x] Audio cues (gunfire, explosions, UI sounds)
- [x] Basic VFX (muzzle flash, impacts, explosions)
- [x] Camera (3rd-person behind vehicle, smooth)
- [x] Frame rate target: 60 FPS on PC (desktop)

---

## 🤔 Should-Have (High Priority, Nice to Have)

### Gameplay Depth
- [ ] Gold Goblin elite (rare spawn, flees, big loot)
- [ ] Status effects (stun, burn, slow) applied by mods
- [ ] Weapon mod system (attachments that stack and interact)
- [ ] Advanced enemy behaviors (dash, dodge, ranged pattern)
- [ ] Vehicle durability (armor > health, compartments)
- [ ] Difficulty settings (easy, normal, hard)

### Co-op Features
- [ ] Local split-screen co-op (2 players, driver + gunner on same quad)
- [ ] Separate motorcycle + quad spawning (each player solo vehicle)
- [ ] Shared loot/XP scaling for co-op runs
- [ ] Co-op HUD layout (side-by-side or top-bottom split)

### Content & Variety
- [ ] 2nd arena variant OR weather effects
- [ ] Procedural difficulty tweak (elite spawn rate varies)
- [ ] 5–8 weapon types (laser, explosive, flamethrower, etc.)
- [ ] Vehicle progression within run (armor upgrade tiers)

### Meta
- [ ] Unlock progression (Quad requires completing 3 runs)
- [ ] Leaderboard (best run scores, local save)
- [ ] Statistics page (total kills, distance traveled, runs completed)
- [ ] Settings menu (difficulty, audio levels, key rebinding)

### Localization
- [ ] German UI fully translated
- [ ] English UI full backup
- [ ] Tooltips for all buttons
- [ ] KI TTS setup plan (not live audio yet, but pipeline)

### Audio
- [ ] 8–12 unique SFX (gunfire, explosions, UI)
- [ ] Enemy vocalizations (simple grunts, howls)
- [ ] Ambient background loop

---

## 💭 Could-Have (Polish, Deferred to WMA+ or Later)

### Advanced Systems
- [ ] Jetpack vehicle special ability
- [ ] Destructible environment (cover, barricades)
- [ ] Dynamic spawn pools (elite wave challenges)
- [ ] Consumables (healing kits, ammo packs, speed boost)
- [ ] Vehicle parts swapping (modular)

### Cosmetics
- [ ] Vehicle skins/painting
- [ ] Enemy variant costumes
- [ ] UI themes (dark mode, high-contrast)
- [ ] Decal packs for customization

### Narrative & Presentation
- [ ] Tutorial mission (scripted intro run)
- [ ] Story snippets (lore about arena, mutants, factions)
- [ ] NPC vendor character (shop keeper personality)
- [ ] End-of-run cinematic summary

### Performance/Mobile
- [ ] LOD system for enemies
- [ ] Batching optimization
- [ ] Mobile resolution scaling
- [ ] Android/iOS controls layout prototype

### Online (Absolutely Deferred)
- [ ] Online multiplayer
- [ ] Matchmaking
- [ ] Cloud leaderboard
- [ ] Cross-platform play

---

## ❌ Out of Scope (Explicitly NOT in WMA)

### Mechanics
- ❌ PvP (player-vs-player combat)
- ❌ Boss encounters (only scaled elite spawns)
- ❌ Story campaign (just arena loops)
- ❌ Permadeath hardcore mode
- ❌ Complex economy (trading, auction house)
- ❌ Inventory tetris (spatial inventory: Truck-only, post-MVP)
- ❌ Vehicle damage states (armor: yes, cosmetic breakage: no)

### Platforms
- ❌ Mobile (Android/iOS) – PC only for WMA
- ❌ Console (Switch, PS5, XSX)
- ❌ VR / AR

### Content
- ❌ 4-player vehicles with interior walking (Truck feature, post-MVP)
- ❌ Dynamic weather (rain, fog, sandstorms affecting gameplay)
- ❌ Multiple arenas (just 1 for WMA, rotation later)
- ❌ Season/event system
- ❌ Battle pass / cosmetic shop

### Audio/Localization
- ❌ Voice acting for characters (TTS infrastructure prepped, not live)
- ❌ Lip-sync animations
- ❌ More than 2 languages (DE/EN only)
- ❌ Fully voiced tutorials (text + icons)

### Quality-of-Life
- ❌ Advanced settings UI (only basic audio/keybind config)
- ❌ Hotswap vehicles mid-game
- ❌ Replay recording
- ❌ Screenshot/video export tools

---

## 📊 Effort Breakdown (By Component)

| Feature | Est. Days | Priority | Risk | Notes |
|---------|-----------|----------|------|-------|
| **Vehicle Controller** | 5–7 | MUST | Low | Kinematic or Rigidbody, simple |
| **Camera System** | 1–2 | MUST | Low | 3rd-person follow + split-screen |
| **Horde Spawner** | 4–5 | MUST | Low | Wave system, difficulty curve |
| **Enemy AI (4 types)** | 6–8 | MUST | Medium | Rigging + simple state machine |
| **Auto-Fire Weapon** | 2–3 | MUST | Low | Raycasts + instantiation |
| **Manual Weapon** | 2–3 | MUST | Low | 2nd weapon system |
| **Damage & Destruction** | 1–2 | MUST | Low | Colliders + HP tracking |
| **Loot Drops** | 2–3 | MUST | Low | Drop tables, magnet radius |
| **Extraction** | 1–2 | MUST | Low | Waypoint + timer + boarding |
| **Equipment Grid UI** | 3–4 | MUST | Medium | Drag-drop mockup |
| **Save/Meta System** | 2–3 | MUST | Low | JSON + PlayPrefs |
| **HUD** | 2–3 | MUST | Low | Simple overlay |
| **VFX & Polish** | 4–6 | MUST | Medium | Particles, feedback |
| **Localization** | 2–3 | MUST | Low | Unity Localization pkg |
| **Split-Screen Co-op** | 4–6 | SHOULD | Medium | Camera split + dual input |
| **Gold Goblin Elite** | 1–2 | SHOULD | Low | Variant behavior |
| **Status Effects** | 2–3 | SHOULD | Low | Simple mod interactions |
| **Settings Menu** | 1–2 | SHOULD | Low | Audio, keybind UI |
| **Quad Vehicle** | 2–3 | SHOULD | Low | Asset swap + 2 seats |
| **QA & Balancing** | 4–6 | SHOULD | Medium | Playtesting, tuning |
| **Documentation** | 2–3 | SHOULD | Low | This doc set |

**Total MUST:** ~35–42 days | **Total SHOULD:** ~20–25 days | **Total (MVP):** ~44–63 person-days

---

## 🎯 Definition of Done (WMA "Playable")

### Code Ready
- [x] Vehicle moves, camera follows, input responsive
- [x] Enemies spawn and chase player
- [x] Weapons fire and hit enemies
- [x] Extraction mechanic works end-to-end
- [x] Save/load persists between sessions

### Content Ready
- [x] 4 enemy archetypes with basic animations
- [x] 2 vehicles (motorcycle, quad) with models/colliders
- [x] 1 arena with playable boundaries
- [x] 1 main weapon + 1 special weapon configured
- [x] UI mockups translated (DE/EN)

### Playtesting
- [x] 2–3 playtests with external testers
- [x] Major bugs fixed (crashes, game-breaking glitches)
- [x] Framerate stable (>30 FPS average, target 60)
- [x] Solo play works from start to extraction
- [x] Split-screen co-op is playable (optional)

### Documentation
- [x] This scope doc
- [x] Setup instructions (how to build in Cursor)
- [x] Known issues list
- [x] Asset attribution sheet

---

## ✅ Launch Criteria

- [x] Solo mode 100% playable (start → extraction → summary)
- [x] Co-op split-screen functional (driver + gunner or dual motorcycle)
- [x] 4 enemy types active with correct scaling
- [x] Save persists between sessions
- [x] DE/EN localization complete (UI, HUD, tooltips)
- [x] No game-breaking crashes
- [x] Framerate stable (>30 FPS, target 60)
- [x] Asset attribution cleaned and documented
- [ ] ✨ **STRETCH:** Gold Goblin implemented
- [ ] ✨ **STRETCH:** Status effects working
- [ ] ✨ **STRETCH:** Quad vehicle fully featured

---

*Version 1.0 – January 2025*