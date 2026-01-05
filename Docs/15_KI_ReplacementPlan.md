# AI Replacement Plan – From Free to Custom

**Version:** 1.0  
**Purpose:** Strategy for replacing free assets with KI-generated custom assets  
**Timeline:** Post-MVP (after WMA stabilizes)

---

## 🎯 Phase Overview

### Phase A: WMA (Current)
- Use free assets (CC0, properly licensed)
- Focus on gameplay loop, not visuals
- Zero custom content needed

### Phase B: WMA+ (Post-MVP, 1–2 months)
- KI-generate improved monsters (custom designs)
- Keep vehicles (too core, custom-develop if needed)
- Upgrade textures via AI upscaling

### Phase C: Full Release
- All major assets custom (unique art style)
- Consistent quality across all categories
- Professional polish

---

## 🤖 AI Asset Generation Workflow

### Monster Archetypes (Highest ROI)

**Process:**

1. **Design Brief** (text prompt)
2. **Generate Base Model** (Meshy, Rodin, 3D diffusion)
3. **Cleanup in Blender** (fix topology, rig)
4. **Texture (Substance 3D Sampler or Ambientcg)** (auto-texture)
5. **Import to Unity** (test, integrate)

**Cost:** Free tools (Blender) + free tier of Meshy/Rodin (~$10/month if needed)

---

## 📋 Detailed Asset Replacement Plan

### 1. Boar Brute (Enemy)

**Why:** Core enemy type, most-killed archetype, distinctive design

**Current:** Quaternius voxel base + manual rigging

**AI Prompt:**

```
Create a low-poly 3D model (1500–2000 tris) of a mutated humanoid boar.

Description:
- Species: Boar-human hybrid, brutish and muscular
- Height: ~1.8m (tall humanoid)
- Build: Massive shoulders, stocky legs, powerful chest
- Face: Elongated boar snout with tusks (pale ivory), blood-red eyes
- Skin: Dark brown fur with rust-orange armor plating bolted on
- Armor: Makeshift metal plates on shoulders, chest, forearms
- Posture: Aggressive, slightly hunched forward (charging stance)
- Animation ready: 6-bone rig (root, spine, chest, left/right shoulder, head)
- Texture: PBR (rust metal, brown fur, worn leather)
- LOD: Provide 2 LOD variants (500 tris @ distance)

Style: Low-poly stylized, NOT realistic, suited to URP (Unity)
File Format: FBX with skeleton, ready for Mecanim humanoid retarget

Reference: Borderlands + Mad Max aesthetic, mutant grunt
```

**Tools to Use:**
- Meshy.ai (text-to-3D, free tier)
- Rodin.ai (alternative, free credits)
- Blender (cleanup, retopo if needed)
- Substance 3D Sampler (auto-texture)

**Effort:** 2–3 days (generation + cleanup + integration)

**Expected Result:** Unique, recognizable, on-brand boar design

---

### 2. Hyena Scout (Enemy)

**Prompt:**

```
Create a low-poly 3D model (1500 tris) of a mutated humanoid hyena.

Description:
- Species: Hyena-human hybrid, lean predator
- Height: ~1.5m (smaller than Boar)
- Build: Lanky limbs, narrow chest, athletic posture
- Face: Narrow canine snout, twitching ears, bright teal eyes (alert)
- Skin: Bone-white fur with teal/cyan markings (glowing accents)
- Armor: Minimal (leather harness, no plating)
- Claws: Visible on hands and feet (weapons)
- Posture: Alert, ready to pounce, strafing movement ready
- Animation ready: 6-bone rig (root, spine, left/right shoulder, head, tail)
- Texture: PBR (white fur, teal markings, leather)
- LOD: 2 variants (350 tris @ distance)

Style: Low-poly stylized, URP
File Format: FBX with Mecanim-ready rig

Reference: Borderlands psychos + hyena predator
```

**Effort:** 2–3 days

---

### 3. Vulture Mutant (Enemy)

**Prompt:**

```
Create a low-poly 3D model (2200 tris) of a mutated humanoid bird-creature.

Description:
- Species: Vulture-human hybrid, predatory flyer
- Height: ~1.7m (tall when standing)
- Build: Hunched, skeletal, with prominent wings
- Face: Beak-like face, feathered, narrow predatory eyes (glowing blue)
- Body: Feathered gray-brown, with electric blue accent stripes
- Wings: Large, tattered, animated fluttering (2 bone IK)
- Claws: Talons on feet and hands (combat-ready)
- Posture: Hover-ready, slightly airborne pose
- Animation ready: 10-bone rig (including wing bones)
- Texture: PBR (feathers, electric accents, worn leather straps)
- LOD: 2 variants (600 tris @ distance)
- Special: Create wing flutter animation loop (no bone required)

Style: Hybrid human-bird, creepy but not grotesque, low-poly stylized

File Format: FBX with skeleton, IK chains for wings

Reference: Dark fantasy harpy + mutant bird, angry and aggressive
```

**Effort:** 3–4 days (wings are complex)

---

### 4. Ape Thrasher (Enemy)

**Prompt:**

```
Create a low-poly 3D model (2400 tris) of a mutated humanoid gorilla.

Description:
- Species: Gorilla-human hybrid, massive brute
- Height: ~2.5m (tallest, most imposing)
- Build: Enormous muscular chest, massive arms, stocky legs
- Face: Gorilla-like, aggressive expression, blood-red war paint stripes
- Skin: Black fur with red / orange war paint tribal markings
- Armor: Scrap metal chest-piece, shoulder guards (heavy)
- Hands: Massive fists with claw-like nails, weapons in themselves
- Posture: Dominant, chest-beating ready, intimidating stance
- Animation ready: 8-bone rig (root, spine x2, shoulders, neck, head)
- Texture: PBR (black fur, red paint, weathered metal)
- LOD: 2 variants (700 tris @ distance)

Style: Primal, aggressive, low-poly stylized

File Format: FBX with Mecanim-ready rig

Reference: Borderlands Badass + primordial gorilla, rage embodied
```

**Effort:** 2–3 days

---

### 5. Gold Goblin (Elite Enemy)

**Prompt:**

```
Create a low-poly 3D model (800 tris) of a tiny, manic gold-skinned goblin.

Description:
- Species: Goblin (unique creature, not humanoid)
- Height: ~0.8m (tiny, sprightly)
- Build: Skinny, frantic energy, expressive
- Face: Greedy, manic expression, glowing golden eyes
- Skin: Bright metallic gold color (unmistakable)
- Trim: Neon glowing borders (electric blue / yellow)
- Clothing: Tattered tech-scrap outfit, pockets jingling with loot
- Posture: Running/fleeing stance, arms flailing, frantic
- Animation ready: 4-bone rig (root, spine, shoulders, head)
- Texture: Metallic gold (PBR metallic 0.8, roughness 0.3), glowing edges
- LOD: 1 variant only (cost: only spawns rarely)

Style: Comic-book manic, bright and unmistakable

File Format: FBX

Reference: Goblin king from 80s fantasy + tech hoarder, treasure gremlin
```

**Effort:** 1–2 days

---

## 🎨 Texture Replacement Strategy

### Current Workflow
1. Free PBR from Poly Haven (applied manually)

### KI-Enhanced Workflow
1. Use base free texture
2. AI upscale (Real-ESRGAN, free)
3. AI-enhance details (Substance 3D Sampler)
4. Custom wear + patina (Substance Painter student license or Blender)

**Effort per texture:** 1 day for full armor/vehicle coverage

---

## 🔧 Decal & Icon Improvements

### Custom Decals (via Midjourney/Stable Diffusion)

**Hazard Stripes:**
```
"Bright yellow and black hazard stripe pattern, worn metal texture, 
post-apocalyptic tech aesthetic, high contrast, tileable"
```

**Graffiti & Markings:**
```
"Sci-fi graffiti tags, spray paint style, neon accents, 
wasteland faction symbols, 2048px tileable"
```

**Effort:** 4–6 hours total (via local stable diffusion)

### Custom Icons (via Midjourney)

**Weapon Icons:**
```
"Sci-fi laser rifle icon, 64x64px, isometric view, 
bright neon glow, high contrast, transparent background"
```

**Effort:** 2 hours (batch generation)

---

## 📊 ROI Priority (What to Replace First)

| Asset | Complexity | Payoff | Time | Priority |
|-------|-----------|--------|------|----------|
| **Boar Brute** | Low | High (iconic) | 2d | ⭐⭐⭐ |
| **Hyena Scout** | Low | Medium | 2d | ⭐⭐⭐ |
| **Ape Thrasher** | Low | High (memorable) | 2d | ⭐⭐⭐ |
| **Vulture Mutant** | Medium | High | 3d | ⭐⭐⭐ |
| **Gold Goblin** | Low | Medium | 1d | ⭐⭐ |
| Decals + Graffiti | Low | Low (polish) | 4h | ⭐⭐ |
| Textures (upscale) | Low | Medium | 3d | ⭐ |

---

## ⚙️ QA Checklist (Per KI Asset)

- [ ] Model loads in Blender without errors
- [ ] Polycount within budget (see Phase overview)
- [ ] Rig is humanoid + Mecanim-compatible
- [ ] Animations retarget correctly from Mixamo
- [ ] PBR parameters sensible (roughness 0.3–0.8, metallic 0–0.5)
- [ ] URP Lit shader applied, GPU instancing enabled
- [ ] No UV issues (no stretching, overlap)
- [ ] Scale correct (matches reference humanoid)
- [ ] LOD variants created + tested
- [ ] Colliders placed correctly
- [ ] Matches visual target aesthetic
- [ ] Texture resolution ≤2K
- [ ] Mobile-friendly (will test post-MVP)

---

## 📝 Prompt Template Library

### Generic Monster Prompt Template

```
Create a low-poly 3D model ({POLYCOUNT} tris) of {DESCRIPTION}.

Specifications:
- Height: {HEIGHT}
- Build: {BUILD_DESCRIPTION}
- Face: {FACE_FEATURES}
- Armor/Clothing: {ARMOR}
- Posture: {STANCE}
- Animation: {BONE_COUNT}-bone rig, {BONE_NAMES}
- Texture: PBR (describe colors + materials)
- LOD: Provide {LOD_COUNT} variants
- Special: {SPECIAL_FEATURES}

Style: Low-poly stylized, URP-compatible, not realistic
Aesthetic: Borderlands + Mad Max + sci-fi wasteland
File: FBX with Mecanim-ready humanoid rig
```

---

## 🔄 Integration Checklist (Per Asset)

1. [ ] KI-generated asset received (FBX)
2. [ ] Import to Assets/Models/KI_Generated/
3. [ ] Rename standardly (e.g., `BoarBrute_KI_v1.fbx`)
4. [ ] Setup LOD groups in prefab
5. [ ] Create animation avatar (Mecanim)
6. [ ] Retarget Mixamo animations
7. [ ] Create material + apply URP Lit
8. [ ] Create colliders
9. [ ] Test in scene (compare to old)
10. [ ] Update ScriptableObject reference
11. [ ] Playtest (feel right?)
12. [ ] Commit to Git

---

## 💰 Cost Estimate (Post-MVP)

| Tool | Cost | What For |
|------|------|----------|
| **Meshy.ai** | Free tier (50 credits/mo) or $10/mo | 5 monsters |
| **Blender** | Free | Cleanup, retopo |
| **Substance 3D Sampler** | Free ($0) | Auto-texturing |
| **Midjourney** | $10/mo | Decals + icons |
| **Real-ESRGAN** | Free | Texture upscaling |
| **Total Monthly** | ~$20/mo | Full custom asset suite |

**Or:** Single-time spend ~$50–100 on paid tools for higher quality

---

## 🎬 Timeline (Post-MVP)

**Week 1–2:** Generate 4 main monsters (boar, hyena, ape, vulture)  
**Week 3:** Gold Goblin + decals  
**Week 4:** Texture upgrades + integration  
**Total:** 1 month to full custom asset suite

---

*KI Replacement Plan v1.0 – January 2025*