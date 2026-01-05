# Cursor + Codex Implementation Runbooks

**Purpose:** Step-by-step prompts for Cursor (code generation) per milestone  
**Format:** Copy-paste into Cursor or Claude Codex  
**Workflow:** Read prompt → accept code → integrate

---

## 🚀 PHASE 0: Setup Runbook

### Prompt 0.1 – Project Structure & Assembly Definitions

```
Create folder structure and .asmdef files for "Horde Arena" (Unity 6 URP):

Folders:
- Assets/Code/Core/ (vehicle, enemy, weapons, horde director)
- Assets/Code/Data/ (ScriptableObjects, configs)
- Assets/Code/UI/ (HUD, menus)
- Assets/Code/Tools/ (editor-only)
- Assets/Code/Tests/
- Assets/Prefabs/ (vehicles, enemies, weapons, UI, loot)
- Assets/Scenes/
- Assets/Assets/ (art, audio, etc.)
- Assets/Settings/

Assembly Definitions:
1. Horde.Data.asmdef: No dependencies
2. Horde.Core.asmdef: Depends on Horde.Data
3. Horde.UI.asmdef: Depends on Horde.Core, Horde.Data
4. Horde.Tools.asmdef: Editor-only, depends on all

Output: Complete .asmdef JSON content.
```

### Prompt 0.2 – Input System Setup

```
Create PlayerActions.inputactions for Unity 6 New Input System.

Control Schemes:
1. Motorcycle Solo:
   - Move: WASD / Left Stick
   - Rotate: Mouse / Right Stick
   - Fire Auto: Space / Button South
   - Fire Manual: E / Button East
   - Interact: F / Button West
   - Menu: Escape / Start

2. Quad Driver:
   - Move: WASD
   - Rotate: Mouse

3. Quad Gunner:
   - Aim: Mouse / Right Stick
   - Fire Main: LMB / Right Trigger
   - Fire Secondary: RMB / Left Trigger

Output: PlayerActions.inputactions JSON with all bindings.
```

### Prompt 0.3 – URP Settings Script

```
Create Assets/Code/Core/RenderingSetup.cs to configure URP programmatically.

Requirements:
- Quality levels: Very High, High, Medium, Low
- Shadows: 1 cascade, 30m distance
- Post-processing: Bloom (0.5), ACES tone mapping, FXAA
- GPU instancing ON, dynamic batching ON

Add [InitializeOnLoad] to apply on startup.
Target: Clean, reusable, no magic numbers.
```

---

## 🚗 PHASE 1: Core Loop Runbook

### Prompt 1.1 – Vehicle Controller

```
Create: Assets/Code/Core/Vehicle/VehicleController.cs

Kinematic vehicle for arcade top-down game.

Input:
- Vector2 moveInput (WASD)
- Vector2 rotateInput (mouse/stick)

Behavior:
- Acceleration: 5 m/s²
- Max Speed: 7 m/s (configurable per vehicle)
- Rotation: Smooth turn toward move direction (120 deg/s)
- Damping: 0.95
- Collision: Kinematic Rigidbody (no gravity)

Methods:
- Move(Vector2 input)
- RotateTo(Vector2 direction)
- GetCurrentSpeed() → float
- TakeDamage(int amount)

Use VehicleData ScriptableObject for configuration.
Target: Responsive arcade feel.
```

### Prompt 1.2 – Cinemachine Camera

```
Create: Assets/Code/Core/Camera/CameraController.cs

Setup Cinemachine virtual camera for top-down vehicle game.

Camera:
- Follow: Vehicle root
- Offset: (0, 2, -3) behind + above
- Damping: 0.3 (smooth but responsive)
- Aim: Always forward

Add reticle (crosshair):
- Quad in world space, centered
- Size: ~50px at 1080p
- Color: Green, semi-transparent

Support split-screen:
- 2 cameras: left 0–50%, right 50–100%
- Both follow same vehicle, slightly different angles

Target: Smooth, responsive, readable.
```

### Prompt 1.3 – Wave Spawner

```
Create: Assets/Code/Core/HordeDirector/WaveSpawner.cs

Simple spawn system for enemy waves.

Behavior:
- Spawn every 10 seconds
- 5 enemies per wave
- Spawn location: Ring 20–40m from player
- Despawn if >50m away

Data:
- enemyPrefabs: Enemy[] (2 types for now)
- spawnRadius, despawnDistance (exposed)
- currentWaveCount, totalEnemiesSpawned (tracked)

Methods:
- SpawnWave()
- Update() (check timer)
- GetEnemyCount() → int

Target: Simple, deterministic spawning.
```

---

## 👹 PHASE 2: Enemies Runbook

### Prompt 2.1 – Enemy Data ScriptableObject

```
Create: Assets/Code/Data/Enemies/EnemyData.cs

ScriptableObject template for enemy archetypes.

Properties:
- enemyId: string
- displayName: string (localization key)
- maxHealth: int
- speed: float (m/s)
- attackDamage: int
- attackRange: float
- detectionRange: float
- knockbackForce: float
- lootValue: int
- archetype: enum (MeleeTank, RangedGlass, AirEvasive, MeleeAoE)
- vfxDeathPath: string
- sfxDeathClip: string

Create instances:
1. BoarBrute.asset (HP: 150, speed: 2.0, melee tank)
2. HyenaScout.asset (HP: 60, speed: 5.0, ranged glass)
3. VultureMutant.asset (HP: 100, speed: 4.5, air evasive)
4. ApeThrasher.asset (HP: 250, speed: 2.5, melee AoE)
```

### Prompt 2.2 – Enemy AI State Machine

```
Create: Assets/Code/Core/Enemy/EnemyAI.cs

Simple state machine with states: Idle, Chase, Attack, Retreat, Dead.

Transitions:
- Idle → Chase: Player detected (< detectionRange)
- Chase → Attack: Player in attackRange
- Attack → Chase: Player moves away
- Chase → Idle: Player far + timeout
- Any → Dead: Health <= 0

Crowd Avoidance:
- If overlapping another enemy, push apart (simple)
- No pathfinding (direct walk toward player)

Target: Clean, extensible.
```

### Prompt 2.3–2.4 – 4 Archetype AIs + Director

```
Create 4 specialist AI scripts (BoarBruteAI, HyenaScoutAI, VultureMutantAI, ApeThrasherAI).
Each inherits from EnemyAI with unique behaviors.

Also create: Assets/Code/Core/HordeDirector/HordeDirector.cs

Manager with:
- Time-based waves
- Difficulty scaling (0–12 min progression)
- Enemy distribution per stage
- Elite spawn rules (0.5% chance)
- Spawn count scaling with time

Target: Balanceable, scalable.
```

---

## ⚔️ PHASE 3: Combat Runbook

### Prompt 3.1–3.3 – Weapons + VFX

```
Create: Assets/Code/Core/Weapons/AutoFireWeapon.cs
- Target tracking (45° arc, nearest enemy)
- Fire rate: 10 shots/sec
- Projectile: Hitscan raycast
- Damage: 10 HP (configurable)

Create: Assets/Code/Core/Weapons/ManualWeapon.cs
- Fire on input (Space bar)
- 0.5s reload cooldown
- Damage: 25 HP per shot
- Aim: Camera forward direction

Create: Assets/Code/Core/Weapons/Projectile.cs
- Generic projectile class
- Velocity, lifetime (5–10s)
- Trigger collider, hit detection
- Object pooling compatible

Create VFX:
- Muzzle flash (0.1s lifetime)
- Impact explosion (0.3–0.5s)
- Tracer line (optional)

Target: Efficient, satisfying.
```

---

## 🎁 PHASE 4: Equipment & Meta Runbook

### Prompt 4.1–4.5 – Loot, Equipment, Save, Summary

```
Create: Assets/Code/Core/Loot/LootTable.cs + LootPickup.cs
- Drop table with probabilities
- Scrap (80%), Tech (15%), Mods (5%)
- Pickup prefab with glow + trigger

Create: Assets/Code/Data/Equipment/EquipmentData.cs
- Equipment types: Weapon, Mod, Consumable
- Stats: damage, fire rate, armor, status effects
- Cost and unlock requirements
- Rarity levels

Create: Assets/Code/UI/EquipmentGridUI.cs + EquipmentSlot.cs
- Grid layout (3–6 slots per vehicle)
- Slot display: icon + name + rarity color
- Click-to-equip interaction
- Tooltip on hover

Create: Assets/Code/Data/Save/SaveManager.cs
- JSON serialization (Newtonsoft)
- Auto-save every 60s
- Load/save methods
- Location: Application.persistentDataPath

Create: Assets/Scenes/RunSummary.unity + RunSummaryUI.cs
- Display: Time, kills, loot
- Award Scrap/Tech
- Next Run / Menu buttons

Also create: Assets/Code/Core/Extraction/ExtractionPoint.cs
- Spawn at 12 min
- Player boards with button hold
- Triggers RunSummary scene
```

---

## 🤝 PHASE 5: Co-op & Polish Runbook

### Prompt 5.1–5.4 – Split-Screen, Input, Localization, VFX

```
Create: Assets/Code/Core/Camera/SplitScreenCamera.cs
- 2 cameras (left 50%, right 50%)
- Both follow vehicle, slightly different angles
- HUD duplicated on each side

Create: Assets/Code/Input/CoopInputManager.cs
- Dual input handling (driver + gunner)
- Auto-detect 2 controllers or hybrid mode
- Driver: movement | Gunner: turret aim + fire

Create: Assets/Code/UI/LocalizationManager.cs
- Singleton for string tables
- SetLanguage(locale: "en" or "de")
- GetLocalizedString(key) → string
- Persist language to SaveManager

Setup string tables in Unity Localization:
- Strings_UI_EN.asset, Strings_UI_DE.asset
- Strings_HUD_EN.asset, Strings_HUD_DE.asset
- Test language switching

Enhance VFX:
- Improve particle colors + sizes
- Add screen shake on hit
- Add hit flash (red) on damage
- Test: <5 FPS cost for 50 particles
```

---

## 🧪 PHASE 6: QA Runbook

### Prompt 6.1–6.3 – Profiler, Balance, Final QA

```
Create: Assets/Code/Tools/PerformanceMonitor.cs
- Display FPS, draw calls, batches, memory
- In-game stats overlay
- Log to file

Create: Assets/Code/Tools/BalanceConfig.cs
- Centralized tuning (enemy health, spawn rate, loot)
- Live adjustment without restart
- [Range] attributes for sanity

Create: Assets/Code/Tools/PerformanceTest.cs
- Spawn 100+ enemies
- Measure FPS drop
- Log bottlenecks

Manual QA:
- Play 5+ full runs (solo + co-op)
- Test all input schemes
- Check German UI text scaling
- Playtest balance (feel right?)
- Fix crashes + major bugs
```

---

## 📋 Summary: Prompts by Phase

| Phase | Core Prompts | Specialist | Total |
|-------|-------------|-----------|-------|
| **0** | 3 | – | 3 |
| **1** | 3 | – | 3 |
| **2** | 4 | – | 4 |
| **3** | 3 | – | 3 |
| **4** | 5 | – | 5 |
| **5** | 4 | – | 4 |
| **6** | 3 | – | 3 |
| **Total** | – | – | **25–30** |

---

*Runbook v1.0 – January 2025*