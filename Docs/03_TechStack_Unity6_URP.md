# Tech Stack – Unity 6, URP & Packages

**Version:** 1.0 | **Last Updated:** January 2025 | **Environment:** Windows / Mac

---

## 📦 Core Engine & Project Setup

### Unity Version
- **Engine:** Unity 6 (LTS, Standard Rendering Pipeline → URP)
- **Editor Version:** 6.0.0 (or latest 6.x patch)
- **Rendering Pipeline:** Universal Render Pipeline (URP)
- **Build Target:** PC Standalone (Windows/Mac) + Future Android/iOS

---

## 🎨 Rendering Configuration (URP)

### Render Settings

```yaml
Levels:
  - Very High: Max draw distance 1000m, shadow quality high
  - High:      Draw distance 500m, shadows medium
  - Medium:    Draw distance 250m, shadows low (WMA Target)
  - Low:       Draw distance 100m, shadow-less (Mobile)

Per Level:
  AntiAliasing: FXAA (low cost)
  TextureQuality: Half (mobile-friendly)
  LODBias: 1.0
  PixelLightCount: 4 (mobile: 1)
```

### URP Asset Settings

```yaml
Rendering:
  RenderScale: 1.0 (PC), 0.75 (mobile target)
  Anti-aliasing: FXAA
  
Shadows:
  Max Distance: 30m
  Cascade Count: 1
  Depth Bias: 1.0
  
Post-Processing:
  Bloom: Enabled (intensity 0.5)
  Tone Mapping: ACES
  Contrast: 0.95
```

### Shader Setup

**Standard Material Template (URP Lit):**
- Base Map (Albedo)
- Normal Map
- Metallic/Smoothness
- GPU Instancing: ON
- Decals: enabled

---

## 📚 Core Packages (Required)

| Package | Version | Purpose | License |
|---------|---------|---------|---------|
| **Universal RP** | Latest 6.x | Core rendering | Unity EULA |
| **Cinemachine** | 2.10+ | Camera system | Unity EULA |
| **Input System** | 1.7+ | Modern input | Unity EULA |
| **TextMesh Pro** | Latest | UI text | Unity EULA |
| **Localization** | 1.5+ | DE/EN strings | Unity EULA |
| **Physics** | built-in | Colliders | Unity EULA |

---

## 🎮 Input System Configuration

### Input Map (New Input System)

**File:** `Assets/Settings/PlayerActions.inputactions`

#### Motorcycle (Solo)
```
Actions:
  Movement: Analog Stick (WASD / Left Stick)
  Rotate: Look Right Stick / Mouse
  Fire Auto: Button South (Space / Gamepad Button South)
  Fire Manual: Button East (E / Gamepad Button East)
  Interact: Button West (F / Gamepad Button West)
  Menu: Button North / Escape
```

#### Co-op (Quad: Driver + Gunner)
```
Scheme A (Dual Controllers):
  Player 1: Controller 1 (movement)
  Player 2: Controller 2 (rotation/turret aim)

Scheme B (Single + Keyboard):
  Driver: Controller 1 (WASD + right stick)
  Gunner: Keyboard (E to swap)
```

---

## 🔧 Physics Setup

### Collision Layers

```yaml
Layers:
  0: Default
  1: Player Vehicle
  2: Enemy
  3: Projectile
  4: Props
  5: Pickup
  6: Trigger
  7: VFX
```

### Vehicle Collider Strategy

**Motorcycle:**
- Root: Kinematic Rigidbody
- Collider: Capsule (0.6m width, 1.2m height)

**Quad:**
- Root: Kinematic Rigidbody
- Collider: Box (1.2m × 0.8m × 2.0m)

**Enemy:** Capsule or Box, Physical collision (not trigger)

**Projectile:** Capsule, Trigger: Yes

---

## 🎬 Animation & VFX Pipeline

### Animation System

**Engine:** Mecanim Animator

**Skeletal Animation:**
- Humanoid rig template (4–6 bones minimum)
- IK optional (deferred)
- Animation clips: Idle, Walk, Attack, Die

### VFX Pipeline (Particle System)

**URP-Compatible Settings:**
- Renderer: Billboard
- Shader: Unlit/Transparent
- Lifetime: 0.5–3.0 seconds
- Max particles: 50 concurrent (WMA target)

---

## 🎵 Audio System

### Audio Mixer

```
Master (100%)
  ├─ SFX (80%)
  │   ├─ Weapons (100%)
  │   ├─ Impacts (80%)
  │   └─ UI (70%)
  ├─ Ambience (60%)
  └─ Music (100%)
```

**Codec:** Ogg Vorbis (streaming)  
**Sample Rate:** 44.1 kHz  
**Channels:** Mono for SFX, Stereo for music

---

## 💾 Save & Data Serialization

### Format: JSON + PlayPrefs

**Structure:**
```json
{
  "playerSave": {
    "scrap": 1500,
    "tech": 45,
    "unlockedVehicles": ["motorcycle", "quad"],
    "runs": [{
      "id": "run_001",
      "duration": 720,
      "enemies_killed": 542,
      "loot_collected": 380
    }],
    "settings": {
      "language": "de",
      "masterVolume": 0.8
    }
  }
}
```

**Location:** `Application.persistentDataPath + /saves/profile.json`

---

## 🌐 Localization (Built-in System)

### Unity Localization Package Setup

```
Assets/Localization/
├─ Strings_UI_EN.asset
├─ Strings_UI_DE.asset
├─ Strings_HUD_EN.asset
├─ Strings_HUD_DE.asset
```

**Workflow:**
1. Mark all user-facing strings with `LocalizedString`
2. Export table to CSV
3. Re-import translated CSV

---

## 🧪 Code Organization & Quality

### Assembly Definitions

```
Assets/Code/
├─ Core/        (assembly: Horde.Core)
├─ UI/          (assembly: Horde.UI)
├─ Data/        (assembly: Horde.Data)
└─ Tools/       (assembly: Horde.Tools, Editor only)
```

### Code Standards

**Language:** C# 10+  
**Style:** PascalCase (public), camelCase (private)  
**Patterns:** ScriptableObjects, object pooling, event system

---

## ⚡ Performance Targets (WMA)

| Metric | Target | Tolerance |
|--------|--------|-----------|
| FPS (PC) | 60 | >30 in heavy |
| Draw calls | <100 | <150 peak |
| Memory (PC) | <2GB | <3GB max |
| Startup | <5s | <10s OK |

---

## 📋 Project Initialization Checklist

- [x] Create Unity 6 project (URP template)
- [x] Clone into `C:\GAMEDEV\HordeArena\`
- [x] Create .gitignore (Unity template)
- [x] Create folder structure
- [x] Create Assembly Definitions
- [x] Import core packages
- [x] Configure Input System
- [x] Configure Physics & Layers
- [x] Create settings assets
- [x] Create base arena scene

---

*Version 1.0 – January 2025*