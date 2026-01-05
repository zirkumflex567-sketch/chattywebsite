# Enemies & Horde Design

**Version:** 1.0  
**Scope:** Enemy archetypes, AI behaviors, balance framework  
**Status:** Design complete, ready for implementation

---

## 👹 Enemy Archetypes (WMA MVP)

### Overview Table

| Archetype | Type | Role | HP | Speed | Damage | Range | Rarity | Notes |
|-----------|------|------|----|----|--------|-------|--------|-------|
| **Boar Brute** | Melee | Tank | 150 | 2.0 m/s | 15 | 2m | Common (20%) | High knockback |
| **Hyena Scout** | Ranged | Glass | 60 | 5.0 m/s | 10 | 20m | Common (25%) | Strafes, fragile |
| **Vulture Mutant** | Ranged | Evasive | 100 | 4.5 m/s | 12 | 15m | Uncommon (15%) | Can dodge |
| **Ape Thrasher** | Melee | AoE Brute | 250 | 2.5 m/s | 20 | 3m | Uncommon (10%) | Ground slam |

---

## 🐗 Boar Brute

**Role:** Melee tank, early game threat  
**Behavior:** Charges at player, applies heavy knockback on collision

### Stats

```yaml
Health: 150 HP
Speed: 2.0 m/s (slow)
Attack Damage: 15 HP
Attack Range: 2m (melee only)
Detection Range: 30m
Knockback Resistance: 0.3 (gets pushed easily, but recovers)
Rarity: Common (20% of spawns)
```

### AI States

1. **Idle** → Wander slowly within detection zone
2. **Chase** → Run at player at constant speed (2 m/s)
3. **Attack** → Stop, stomp ground, deal damage in 2m radius
4. **Retreat** → N/A (always charges)
5. **Dead** → Collapse, despawn after 1s

### Attack Pattern

- Charges in straight line toward player
- On collision: knockback applied to player vehicle
- Damage dealt: 15 HP
- Recovery time: 1 second (standing up animation)

### Loot

- Scrap: 15–25 (common drops)
- Tech: 0 (never drops)
- Mod: 0 (never drops)

### Color & Visuals

- Primary: Dark brown fur
- Secondary: Rust/orange armor plates
- Tusks: Pale ivory
- Eyes: Glowing red (threat indicator)
- Size: ~1.8m tall, 2m wide

---

## 🐕 Hyena Scout

**Role:** Ranged glass cannon, first ranged threat  
**Behavior:** Strafes while attacking, paper-thin

### Stats

```yaml
Health: 60 HP (fragile)
Speed: 5.0 m/s (fast)
Attack Damage: 10 HP
Attack Range: 20m (ranged)
Detection Range: 35m
Knockback Resistance: 1.0 (barely affected by knockback)
Rarity: Common (25% of spawns)
```

### AI States

1. **Idle** → Trot around, alert posture
2. **Chase** → Run at player, maintaining 15m distance
3. **Attack** → Strafe left/right, fire projectiles at player
4. **Retreat** → Back away if health < 30%
5. **Dead** → Collapse, ragdoll effect

### Attack Pattern

- Fires hitscan projectiles (instant hit)
- Fire rate: 2 shots/second
- Damage per shot: 5 HP
- Total DPS: 10 HP/second if sustained
- Strafes in figure-8 pattern to avoid player fire

### Projectile

- Visual: Small blue energy bolt
- Speed: N/A (hitscan)
- Lifetime: N/A (instant)
- Impact VFX: Blue burst (no damage zone, just visual)

### Loot

- Scrap: 8–12
- Tech: 10% chance to drop 1–2 Tech
- Mod: 5% chance (ranged mod only)

### Color & Visuals

- Primary: Bone white fur
- Secondary: Teal/cyan markings (glowing accents)
- Eyes: Bright teal (AI alert state)
- Size: ~1.5m tall, lean build
- Ears: Pointed, twitching (alert animation)

---

## 🦅 Vulture Mutant

**Role:** Aerial evasive, mid-game difficulty spike  
**Behavior:** Hovers above ground, dodges attacks, aggressive ranged

### Stats

```yaml
Health: 100 HP (moderate)
Speed: 4.5 m/s (fast)
Attack Damage: 12 HP
Attack Range: 18m (ranged)
Detection Range: 40m (sees far)
Knockback Resistance: 0.7 (moderate)
Can Dodge: Yes (10% evasion per shot)
Rarity: Uncommon (15% of spawns)
```

### AI States

1. **Idle** → Hover at 1m height, slow bob
2. **Chase** → Maintain altitude, circle around player at distance
3. **Attack** → Hover-fire projectiles, dash away after 3 shots
4. **Dodge** → If hit, quick dash to random side (0.5s cooldown)
5. **Retreat** → If health < 40%, fly upward and away
6. **Dead** → Fall, impact VFX

### Attack Pattern

- Fires projectiles from altitude (15m height)
- Fire rate: 1.5 shots/second
- Damage per shot: 6 HP
- Fires 3 bursts, then retreats 5m
- Cycle repeats

### Projectile

- Visual: Gray feather projectile with electric blue trail
- Speed: 8 m/s (slow moving)
- Lifetime: 5 seconds
- Dodge: 15% chance to miss (player skill can increase)

### Loot

- Scrap: 12–18
- Tech: 20% chance (2–4 Tech)
- Mod: 10% chance (air-based mod, rare)

### Color & Visuals

- Primary: Feathered gray body
- Secondary: Electric blue wing accents + trim
- Eyes: Glowing blue (evasive alert)
- Wings: Tattered, animated flutter
- Size: ~1.7m wingspan, 1.2m tall

---

## 🦍 Ape Thrasher

**Role:** Melee AoE brute, late-game tank  
**Behavior:** Aggressive, ground slam attack, high damage output

### Stats

```yaml
Health: 250 HP (very tanky)
Speed: 2.5 m/s (moderate-slow)
Attack Damage: 20 HP (melee) + AoE zone
Attack Range: 3m (melee) + 5m (slam AoE)
Detection Range: 25m
Knockback Resistance: 0.2 (knockback-resistant)
Rarity: Uncommon (10% of spawns)
```

### AI States

1. **Idle** → Chest-beat animation, aggressive posture
2. **Chase** → Lunge at player, slow but relentless
3. **Attack** → Swing arms (melee) or ground slam (AoE)
4. **Ground Slam** → Stop, jump, slam ground, create shock zone
5. **Dead** → Collapse, heavy impact

### Attack Pattern

**Melee:**
- Swings arms in wide arc
- Damage: 20 HP on direct hit
- Range: 3m
- Frequency: Every 2 seconds
- Can hit multiple targets (if vehicle surrounded)

**Ground Slam (Special):**
- Executed every 4th attack
- Jump 2m high, slam ground
- Creates AoE zone: 5m radius
- Damage: 15 HP to all in zone
- Knockback: Strong (1m push)
- Recovery time: 1.5 seconds (long window to escape)

### Loot

- Scrap: 30–40 (high value)
- Tech: 30% chance (3–5 Tech)
- Mod: 15% chance (armor or heavy mod)

### Color & Visuals

- Primary: Black fur with red war paint stripes
- Secondary: Scrap metal armor on chest/shoulders
- Eyes: Blood red, feral (aggression indicator)
- Size: ~2.5m tall, 1.8m wide, massive build
- Animation: Chest-beating idle, aggressive grunts

---

## 💰 Elite: Gold Goblin

**Role:** Rare, fleeing, high-value loot  
**Behavior:** Flees on sight, collects nearby loot, desperately valuable

### Stats

```yaml
Health: 20 HP (ultra-fragile)
Speed: 7.0 m/s (very fast)
Attack Damage: 0 (never attacks)
Attack Range: N/A
Detection Range: 50m (spots player from far)
Knockback Resistance: 2.0 (immune to knockback)
Spawn Rate: 0.1% base (1 per 1000 enemies)
Special Rule: Despawns after 60 seconds if not caught
```

### AI States

1. **Idle** → N/A (instantly alerts)
2. **Flee** → Runs away from player at max speed
3. **Collect** → Stops briefly to grab nearby loot items
4. **Dead** → Explosion, drops treasure

### Behavior

- On spawn: Immediately aware of player, starts running
- Collects loot: Pauses 0.5s to grab items within 5m radius
- Fleeing: Always moves away from player
- Despawn: If not caught within 60s, vanishes (loses loot)

### Loot (MASSIVE MULTIPLIER)

- Scrap: 100–150 (5x multiplier)
- Tech: 20–30 (5x multiplier)
- Guaranteed Mod: Always drops 1 rare mod

### Color & Visuals

- Primary: **Bright gold** (unmistakable)
- Secondary: Neon trim (glowing)
- Eyes: Glowing golden (greedy expression)
- Size: Tiny, ~0.8m tall, manic movements
- Animation: Frantic running, arms flailing, cackle SFX

### Spawn Rules

- Cannot be forced to spawn
- Spawns randomly based on base 0.1% chance per enemy
- Can occur at any time during run
- Alert on screen: "GOLD GOBLIN SPOTTED!" (HUD warning)

---

## 🤖 AI State Machine Framework

```csharp
public class EnemyAI : MonoBehaviour
{
    protected enum State { Idle, Chase, Attack, Retreat, Dead }
    protected State currentState;
    
    protected virtual void UpdateState()
    {
        switch (currentState)
        {
            case State.Idle:
                UpdateIdle();
                break;
            case State.Chase:
                UpdateChase();
                break;
            case State.Attack:
                UpdateAttack();
                break;
            // ... etc
        }
    }
    
    protected virtual void TransitionTo(State newState)
    {
        // Exit current state
        // Enter new state
        currentState = newState;
    }
}
```

---

## 🎯 Balance Parameters (Tunable)

**Difficulty Multiplier** (scales with time):

```yaml
0–2 min:  1.0x (baseline stats)
2–5 min:  1.2x (20% harder)
5–10 min: 1.5x (50% harder)
10+ min:  2.0x (2x stats)
```

**Spawn Distribution** (by time):

```yaml
0–2 min:  50% Hyena, 30% Vulture, 20% Boar, 0% Ape
2–5 min:  35% Hyena, 30% Vulture, 20% Boar, 15% Ape
5–10 min: 20% Hyena, 25% Vulture, 25% Boar, 30% Ape
10+ min:  25% each (full chaos)
```

---

## ✅ Enemy Implementation Checklist

- [ ] Boar Brute: Model + rig + animations
- [ ] Hyena Scout: Model + rig + animations
- [ ] Vulture Mutant: Model + rig + wing geometry
- [ ] Ape Thrasher: Model + rig + heavy animations
- [ ] Create EnemyData ScriptableObjects for each
- [ ] Implement base EnemyAI state machine
- [ ] Create specialist AI scripts per archetype
- [ ] Test AI transitions + behavior
- [ ] Balance health/damage values via playtest
- [ ] Add Gold Goblin (optional stretch goal)
- [ ] VFX for attacks (slam, projectiles, death)
- [ ] SFX for each enemy (death, attack, alert)

---

*Version 1.0 – January 2025*