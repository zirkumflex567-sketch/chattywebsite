# Horde Director & Wave System

**Version:** 1.0  
**Purpose:** Manage enemy spawning, difficulty scaling, wave progression  
**Architecture:** Time-based, data-driven via WaveRules ScriptableObject

---

## 🌊 Wave System Overview

**Goal:** Create escalating challenge over ~12 minute run

```
Time:        0min    2min    5min    8min    12min   (Extraction)
Difficulty:  Easy → Medium → Hard → Very Hard → Peak
Spawn Rate:  5/min   8/min   12/min  18/min  25/min
Total Count: 0       20      60      120     200+
```

---

## ⏰ Time-Based Difficulty Curve

### Stage 1 (0–2 minutes) - Easy Warmup

**Objective:** Learn controls, see first 2 enemy types

```yaml
Spawn Rate: 5 enemies per 60 seconds
Total Spawned: ~10 enemies
Enemy Distribution:
  - 50% Hyena Scout (ranged, teach dodging)
  - 30% Vulture Mutant (air threat)
  - 20% Boar Brute (melee tank, learn collision)
  - 0% Ape Thrasher (not yet)
Elite Spawn: No (too early)
Gold Goblin: No

Player Experience:
- Ample breathing room
- Learn weapon mechanics
- First team combo practice
```

### Stage 2 (2–5 minutes) - Medium Ramping

**Objective:** Introduce all 4 enemy types, increase pressure

```yaml
Spawn Rate: 8 enemies per 60 seconds
Total Spawned: ~30 cumulative
Enemy Distribution:
  - 35% Hyena Scout (still common)
  - 30% Vulture Mutant (persistent threat)
  - 20% Boar Brute (melee pressure)
  - 15% Ape Thrasher (first appearance, rare)
Elite Spawn: First elite at 3:00 min (uncommon)
Gold Goblin: Possible (0.1% per spawn)

Player Experience:
- All enemy types introduced
- First tank enemy (Ape)
- First equipment dropszs appear
- Co-op synergy becomes valuable
```

### Stage 3 (5–8 minutes) - Hard Acceleration

**Objective:** Multiple threats simultaneous, resource pressure

```yaml
Spawn Rate: 12 enemies per 60 seconds
Total Spawned: ~70 cumulative
Enemy Distribution:
  - 20% Hyena Scout (reduced)
  - 25% Vulture Mutant (steady)
  - 25% Boar Brute (increased tanks)
  - 30% Ape Thrasher (major threat now)
Elite Spawn: ~1–2 elite enemies per minute (more common)
Gold Goblin: Possible (still rare)

Player Experience:
- Screen filled with 50+ enemies
- Weapon overheating (if applicable)
- Equipment upgrades critical
- Must manage ammo/cooldowns
- Extraction point visible on map
```

### Stage 4 (8–12 minutes) - Very Hard / Peak

**Objective:** Overwhelming horde, escape is goal

```yaml
Spawn Rate: 18–25 enemies per 60 seconds
Total Spawned: ~150+ cumulative
Enemy Distribution:
  - 25% Hyena Scout
  - 25% Vulture Mutant
  - 25% Boar Brute
  - 25% Ape Thrasher (equal chaos)
Elite Spawn: 1–2 per 30 seconds (very frequent)
Gold Goblin: Possible (still rare but chances increase)

Player Experience:
- 100+ enemies on-screen simultaneously
- Constant incoming threat
- Frame rate test (optimized rendering needed)
- Vehicle durability matters (armor plating)
- Extraction becomes relief (goal, not punishment)
- Feeling of "survived" not "won"
```

---

## 📊 Spawn Algorithm

**Pseudo-code:**

```
Every 60 seconds:
  1. Calculate time elapsed in minutes
  2. Determine difficulty stage (1–4)
  3. Get spawn count for stage (base 5 + time multiplier)
  4. For each spawn:
     a. Roll random enemy type from stage distribution
     b. Pick spawn location (ring 25–40m from player)
     c. Instantiate enemy from pool
     d. Register enemy in active list
  5. Check for elite/gold spawn (based on chance)
```

---

## 🎲 Enemy Type Distribution

**Used as weighted random pool:**

```csharp
float[] distribution = { 0.50f, 0.30f, 0.20f, 0.00f }; // Stage 1
// Index: [Hyena, Vulture, Boar, Ape]

Random.Range(0f, 1f) → 0.65
  0.50 < 0.65 < 0.80 → Vulture selected
```

---

## 👑 Elite Spawn Rules

### Elite Selection

**Formula:**
```
eliteChance = (timeSinceLastElite / 30) * baseEliteChance
baseEliteChance = 0.005 (0.5% per spawn)
```

**Result:** Approximately 1 elite per 200 normal spawns = 1–2 per minute late-game

### Elite Behavior

- **Regular Elite:** Same as base archetype but **+50% health, +30% damage**
- **Gold Goblin:** Special rules (see Enemies_HordeDesign.md)

---

## 💥 Spawn Location Strategy

**Goal:** Don't spawn enemies inside player view, don't cluster all in one direction

**Algorithm:**

```
spawnRadius = 25–40m from player
spawnAngle = Random(0–360°)
spawnPos = playerPos + (direction * spawnRadius)

// Avoid clustering
if (enemies near spawnAngle within 30°)
  spawnAngle += Random(30°–120°) // Spread out
```

**Result:** Enemies appear on edges, surround from all angles

---

## 📉 Despawn (Memory Management)

**Criteria:**

```
if (distanceFromPlayer > 60m AND timeSinceSeen > 10s)
  Despawn(enemy)
```

**Rationale:** Keep ~100 active enemies on-screen, remove straggler zombies

**Cap:** Maximum 200 enemies active (safety limit to prevent lag)

---

## 🎯 Director Tuning Parameters

**All exposed in WaveRules ScriptableObject:**

```csharp
public class WaveRules : ScriptableObject
{
    // Timing
    public float waveIntervalSeconds = 60f;
    public float baseSpawnCount = 5f;
    
    // Difficulty stages
    public float[] stageDifficultyMultipliers = 
        { 1.0f, 1.6f, 2.4f, 3.6f };
    
    // Enemy distribution per stage
    public float[][] enemyDistributions = new[]
    {
        new[] { 0.50f, 0.30f, 0.20f, 0.00f },  // Stage 1
        new[] { 0.35f, 0.30f, 0.20f, 0.15f },  // Stage 2
        new[] { 0.20f, 0.25f, 0.25f, 0.30f },  // Stage 3
        new[] { 0.25f, 0.25f, 0.25f, 0.25f },  // Stage 4
    };
    
    // Elite spawn
    public float eliteSpawnChance = 0.005f;
    public float goldGoblinChance = 0.001f;
    
    // Spawn radius
    public float spawnRadiusMin = 25f;
    public float spawnRadiusMax = 40f;
}
```

---

## 🔄 Run Summary Hooks

**Data tracked by HordeDirector:**

```csharp
public class HordeDirector : MonoBehaviour
{
    public int totalEnemiesSpawned { get; private set; }
    public int totalEnemiesKilled { get; private set; }
    public int eliteEnemiesKilled { get; private set; }
    public float avgEnemiesOnScreen { get; private set; }
    public int goldGoblinsSpawned { get; private set; }
    public int goldGoblinsKilled { get; private set; }
}
```

**Reported at run end:**
- "Spawned 250 enemies"
- "Killed 180 (72% kill rate)"
- "Defeated 5 elites"
- "Saw 1 Gold Goblin (did not catch)"

---

## ⚙️ Implementation Checklist

- [ ] Create WaveRules ScriptableObject template
- [ ] Create HordeDirector.cs (wave manager)
- [ ] Implement spawn timer + distribution logic
- [ ] Implement despawn logic (memory management)
- [ ] Implement elite spawn rules
- [ ] Test difficulty curve (feel right at each stage?)
- [ ] Test performance (200 enemies = 30 FPS minimum)
- [ ] Tune spawn rates via playtest
- [ ] Add debug UI (real-time enemy count, spawn rate)

---

*Version 1.0 – January 2025*