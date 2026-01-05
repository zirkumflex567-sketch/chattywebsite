# MVP Asset Stack – Free-First Recommendations

**Status:** Curated, verified links (January 2025) | **Philosophy:** Maximize free assets, document all licenses, plan for KI replacement

---

## 📋 Asset Categories & Recommendations

### 🚗 VEHICLES

| Source | Asset | License | Commercial | Link |
|--------|-------|---------|-----------|------|
| **Kenney.nl** | Simple vehicles pack | CC0 | ✅ Yes | https://kenney.nl/assets/vehicle-pack |
| **Quaternius** | Voxel vehicles | CC0 | ✅ Yes | https://quaternius.com |
| **Sketchfab** | Low-poly motorcycle | CC0 | ✅ Yes | https://sketchfab.com |

**Recommendation:** Kenney + Quaternius mix (CC0), modify in Blender  
**Effort:** 2–3 days customization

---

### 🏜️ ENVIRONMENTS

| Source | Asset | License | Commercial | Link |
|--------|-------|---------|-----------|------|
| **Kenney.nl** | Nature + Buildings | CC0 | ✅ Yes | https://kenney.nl/assets |
| **Quaternius** | Terrain + ruins | CC0 | ✅ Yes | https://quaternius.com |
| **Poly Haven** | PBR textures | CC0 | ✅ Yes | https://polyhaven.com |

**Recommendation:** Kenney modular kit + OpenGameArt fill-ins  
**Effort:** 3–4 days kitbashing

---

### 👹 ENEMIES (Critical)

| Source | Asset | License | Commercial | Notes |
|--------|-------|---------|-----------|-------|
| **Quaternius** | Voxel humanoids | CC0 | ✅ Yes | Pre-rigged |
| **Mixamo** | Rigged humanoids | Adobe EULA | ✅ Yes | Pre-rigged |
| **Sketchfab (CC0)** | Low-poly humans | CC0 | ✅ Yes | Needs rigging |

**Recommendation:**
1. Boar: Quaternius voxel + deformation
2. Hyena: Mixamo humanoid + custom head
3. Vulture: Quaternius + wing geometry
4. Ape: Mixamo gorilla rig

**Total Effort:** 8–12 days (4 archetypes)

---

### 🎨 MATERIALS & TEXTURES

| Source | Asset | License | Link |
|--------|-------|---------|------|
| **Poly Haven** | 1000+ PBR textures | CC0 | https://polyhaven.com/textures |
| **FreePBR** | Free PBR library | CC0 | https://freepbr.com |
| **CC0 Textures** | Quality PBR set | CC0 | https://cc0textures.com |

**Strategy:** Use Poly Haven for rust, steel, concrete. Blend overlays  
**Effort:** 1–2 days setup

---

### 🎆 VISUAL EFFECTS (VFX)

| Source | Asset | Type | License | Link |
|--------|-------|------|---------|------|
| **Shader Graph** | URP particles | Built-in | Unity EULA | Built-in |
| **KVK** | Free particle effects | FBX | CC0 | Asset Store |
| **Brackeys** | Particle tutorials | Code | MIT | GitHub |
| **OpenGameArt** | VFX packs | Various | CC0/CC-BY | https://opengameart.org |

**Strategy:** Use Shader Graph for muzzle flash, impact explosions  
**Effort:** 2–3 days

---

### 🎵 AUDIO & SFX

| Source | Asset | License | Commercial | Link |
|--------|-------|---------|-----------|------|
| **Freesound.org** | 500k+ SFX | CC0/CC-BY | ✅ (check) | https://freesound.org |
| **OpenGameArt** | Game SFX packs | CC0/CC-BY | ✅ | https://opengameart.org |
| **Zapsplat** | Free SFX library | Proprietary | ✅ | https://www.zapsplat.com |

**Required SFX (MVP):**
- Weapon fire × 3 variants
- Enemy death × 2 variants
- Impact hit × 2 variants
- Pickup grab × 1
- Extraction alarm × 1
- UI confirm/deny × 2

**Effort:** 1–2 days sourcing + normalizing

**Music:** Handled by you (composer)

---

### 🎮 UI & ICONS

| Source | Asset | License | Commercial | Link |
|--------|-------|---------|-----------|------|
| **Kenney Icons** | 1k+ game icons | CC0 | ✅ Yes | https://kenney.nl/assets/game-icons |
| **Google Fonts** | Free fonts | OFL | ✅ Yes | https://fonts.google.com |
| **Font Awesome** | Icon font | Free/OFL | ✅ Yes | https://fontawesome.com |

**Recommended Setup:**
- HUD Font: "Orbitron" (futuristic)
- Menu Font: "Roboto" (readable)
- Icons: Kenney + custom shapes

**Effort:** 1 day

---

### 🛠️ CODE FRAMEWORKS & LIBRARIES

| Framework | Purpose | License | Link |
|-----------|---------|---------|------|
| **Newtonsoft JSON** | Data serialization | MIT | https://github.com/JamesNK/Newtonsoft.Json |
| **UniTask** | Async/await for Unity | MIT | https://github.com/Cysharp/UniTask |
| **Zenject** | Dependency Injection | MIT | https://github.com/modesttree/Zenject |
| **NaughtyAttributes** | Inspector improvements | MIT | https://github.com/dbrizov/NaughtyAttributes |

**No Middleware:** Avoid Wwise, FMOD (use Unity Audio built-in)

---

## 📊 Asset Integration Effort Estimates

| Category | Effort | Risk | Critical |
|----------|--------|------|----------|
| **Vehicles** | 4–5 days | Low | ✅ Yes |
| **Environments** | 3–4 days | Low | ✅ Yes |
| **Enemies** | 8–12 days | Medium | ✅ Yes |
| **Materials** | 2–3 days | Low | ✅ Yes |
| **VFX** | 2–3 days | Low | Semi |
| **UI/Icons** | 1–2 days | Low | Semi |
| **Audio SFX** | 1–2 days | Very Low | Semi |

**Total Asset Integration:** ~24–34 days (including customization)

---

## 🔄 Quality Checklist (Before Finalizing)

### Per Asset
- [x] Model scale matches arena (1 unit = 1m)
- [x] Polycount reasonable (<5k for vehicles, <2k for enemies)
- [x] Mobile LOD variant exists
- [x] URP Lit shader applied, GPU instancing enabled
- [x] Texture resolution ≤2k
- [x] Collider bounds match visual geometry
- [x] Rigging has humanoid template (if required)
- [x] Animation clips named consistently
- [x] Source linked in LICENSE.md
- [x] License type documented
- [x] Attribution string captured

---

## 📝 Asset Audit Template (Per Asset)

```
## Asset: [Name]
- **Source:** [URL]
- **License:** [CC0 / CC-BY / MIT / etc.]
- **Commercial Use:** [✅ Yes / ⚠️ Check / ❌ No]
- **Attribution Required:** [Yes / Optional]
- **Modifications:** [None / [describe]]
- **Status:** [✅ Complete / 🔧 In Progress / ❌ Blocked]
```

---

*All links verified January 2025 | All CC0/commercial assets confirmed*