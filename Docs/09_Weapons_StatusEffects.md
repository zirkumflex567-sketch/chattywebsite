# Weapons & Status Effects

**Version:** 1.0  
**Scope:** Weapon systems, mods, status effects, balance  
**Architecture:** Data-driven, ScriptableObject-based

---

## 🔫 Weapon System Architecture

### Weapon Types

1. **Auto-Fire** (Mounted, tracks enemies)
2. **Manual** (Player-controlled, higher damage)
3. **Mod** (Attachment, passive boost or active ability)
4. **Status Effect** (Applied on hit, modifies enemy behavior)

---

## 🎯 Auto-Fire Weapon

**Characteristics:**
- Mounted to vehicle hardpoint
- Automatically tracks nearest enemy
- Fires continuously with configurable rate
- Lower damage per shot (balanced for "free" nature)

**Example: Light Rifle**

```yaml
Name: Light Rifle
Damage per shot: 10 HP
Fire rate: 10 shots/sec (0.1s interval)
DPS: 100 HP/sec
Tracking range: 45m
Max targets: 1 (nearest)
Reload: N/A (continuous fire)
Ammo: Infinite (WMA MVP)

VFX: Yellow/white muzzle flash
SFX: Pew-pew-pew repetitive fire
Recoil: Slight camera shake (0.05 amplitude)
```

**AI:**
- Find nearest enemy in 45° arc (forward + 22.5° left/right)
- Track that enemy (smooth rotation)
- Fire at target location
- Sweep to next target when previous dies

---

## 💥 Manual Weapon

**Characteristics:**
- Player directly controls fire
- Higher damage per shot
- Manual aim (camera direction)
- Cooldown or ammo limitation (future)

**Example: Rocket Launcher**

```yaml
Name: Rocket Launcher
Damage per shot: 50 HP (direct hit) + 20 HP AoE
Blast radius: 3m
Fire rate: 1 shot / 2 sec (0.5 shots/sec)
DPS: 25 HP/sec (if all hit)
Range: 30m
Reload: 2 seconds (cooldown)
Ammo: Infinite (WMA MVP)

VFX: Large explosion, dust cloud
SFX: Heavy boom, blast rumble
Recoil: Significant camera shake (0.2 amplitude, 0.2s)
Knockback: Applies knockback to hit enemies
```

**Mechanics:**
- Player presses fire button
- Check cooldown (2s between shots)
- Instantiate projectile at gun hardpoint
- Set velocity toward camera forward
- Projectile travels until hit or despawn (5s)
- On hit: AoE damage in 3m radius

---

## ⚙️ Weapon Mods (Upgrades)

**Applied to equipped weapons, stack effects**

### Damage Mod

```yaml
Name: Damage Boost I
Type: Passive (always active)
Effect: +15% damage to all weapons
Cost: 50 Scrap / 10 Tech
Rarity: Common
Stack: Yes (up to 3, +45% total)
```

### Fire Rate Mod

```yaml
Name: Rapid Fire
Type: Passive
Effect: +20% fire rate (faster cooldown/interval)
Cost: 60 Scrap / 12 Tech
Rarity: Uncommon
Stack: Yes (up to 2, +40% total)
```

### Armor Plating

```yaml
Name: Armor Plating I
Type: Passive
Effect: +25 max vehicle armor
Cost: 40 Scrap / 8 Tech
Rarity: Common
Stack: Yes (up to 4, +100 armor)
```

### Energy Shield (Active)

```yaml
Name: Energy Shield
Type: Active (1 charge per run)
Effect: Temporary invulnerability (3 seconds)
Cooldown: 60 seconds (after use)
Cost: 30 Tech
Rarity: Rare
Activation: Press special button (F key)
```

---

## 💊 Status Effects

**Applied via weapon mods or enemy attacks**

### Stun

```yaml
Duration: 2 seconds
Effect: Enemy frozen in place, cannot move or attack
Visuals: Blue electricity around enemy
Sound: Electric buzz
Enemy Resistance: Some enemies immune (Ape less affected)
```

**Usage:**
- Weapon mod: "Stun Round I" (10% chance on hit, 1.5s stun)
- Cost: 20 Tech (rare)

### Slow

```yaml
Duration: 5 seconds
Effect: Reduce movement speed by 50%
Visuals: Blue trailing effect, slower animation
Sound: Whoosh downward pitch
Stacks: No (refreshes instead)
```

**Usage:**
- Weapon mod: "Chilling Projectile" (100% chance, 5s slow)
- Cost: 15 Tech

### Burn

```yaml
Duration: 4 seconds
Damage: 3 HP per second (12 HP total over 4s)
Visuals: Orange flame effect on enemy
Sound: Crackling fire
Stacks: Yes (multiple burns refresh duration + damage)
```

**Usage:**
- Weapon mod: "Incendiary Round" (25% chance, burn for 4s)
- Cost: 25 Tech

### Poison

```yaml
Duration: 6 seconds
Damage: 2 HP per second (12 HP total)
Visuals: Green gas cloud, enemy glowing green
Sound: Toxic hiss
Stacks: Yes
```

**Usage:**
- Weapon mod: "Toxic Spray" (corrosive spray attack)
- Cost: 20 Tech

---

## 🎲 Weapon Balance (WMA MVP)

### By Tier

**Starter Loadout:**
- Light Rifle (auto-fire, balanced)
- No manual weapon (optional)

**Tier 1 (10 Scrap):**
- Pistol (manual, faster fire rate, 15 HP/shot)
- Shotgun (manual, slow, 60 HP/shot, close range)

**Tier 2 (30 Tech):**
- Laser Rifle (auto-fire, 12 HP/shot, fast)
- Rocket Launcher (manual, 50 HP + AoE)

**Tier 3 (50 Tech, post-MVP):**
- Plasma Cannon (high damage, slow cooldown)
- Flamethrower (DoT, short range)

---

## 📊 Damage Scaling Example

**Light Rifle:**
- Base DPS: 100 HP/sec
- With Damage Boost I (+15%): 115 HP/sec
- With Damage Boost II (+15%): 132 HP/sec
- With Rapid Fire (+20%): 159 HP/sec
- Max: ~200 HP/sec with all mods

**Against Boar Brute (150 HP):**
- Base weapon: 1.5 seconds to kill
- With 2 mods: 0.75 seconds to kill

---

## 🔄 Weapon Integration

**Prefab Structure:**

```
LaserRifle (Root)
├─ Visuals/
│  ├─ BarrelMesh
│  ├─ ScopeMount
│  └─ EnergyCell (emissive)
├─ Hardpoint (HP_AutoFire or HP_ManualWeapon)
├─ VFX_MuzzleFlash (particle anchor)
├─ SFX_Fire (AudioSource)
└─ [AutoFireWeapon or ManualWeapon script]
```

**Script Integration:**

```csharp
public class AutoFireWeapon : MonoBehaviour
{
    public EquipmentData data;
    
    public void UpdateAim() { /* find target */ }
    public void Fire() { /* create projectile, apply mods */ }
    public void ApplyMod(EquipmentData mod) { /* boost stats */ }
}
```

---

## ⚙️ Implementation Checklist

- [ ] Create Weapon base class + Auto/Manual variants
- [ ] Create Projectile class + pooling system
- [ ] Create StatusEffect system + individual effect classes
- [ ] Implement weapon tracking (auto-fire)
- [ ] Implement manual fire + aiming
- [ ] Create weapon VFX (muzzle, impact)
- [ ] Create weapon SFX + audio mixer integration
- [ ] Implement mod stacking logic
- [ ] Create weapon UI (ammo, cooldown indicators)
- [ ] Test damage values + scaling
- [ ] Balance weapons via playtesting

---

*Version 1.0 – January 2025*