# Vehicles & Equipment System

**Version:** 1.0 | **Scope:** WMA MVP + Post-MVP Roadmap | **Architecture:** ScriptableObject-based, hot-swappable

---

## 🚗 Vehicle Progression Model

### WMA MVP Vehicles

#### **Motorcycle** (Solo Pilot)
- **Seats:** 1 (Driver only)
- **Equipment Slots:** 2–3
- **Auto-Fire Hardpoints:** 1 (front-mounted)
- **Manual Weapon:** Yes
- **Speed:** High (7 m/s)
- **Armor:** Low (100)
- **Unlock:** Default

**Hardpoint Anchors:**
```
Root
├─ FrontWeapon (HP_AutoFire_Front)
├─ RearWeapon (HP_ManualWeapon_Rear)
├─ DriverSeat
├─ Camera anchor
└─ VFX/SFX anchors
```

#### **Quad/ATV** (Solo or Co-op)
- **Seats:** 2–3 (Driver + Gunner + passenger)
- **Equipment Slots:** 4–6
- **Auto-Fire Hardpoints:** 1–2 (roof turret)
- **Manual Weapon:** Yes (gunner)
- **Speed:** Medium (5 m/s)
- **Armor:** Medium (150)
- **Unlock:** 50 Scrap + 3 runs completed

**Seating & Hardpoint Layout:**
```
Root
├─ Driver Seat
├─ Gunner Seat (turret rotation point)
├─ Passenger Seat (optional equipment)
├─ RoofTurret (HP_AutoFire_Main, rotates)
├─ SideMounted (HP_ManualWeapon_Left/Right)
├─ EquipmentAnchors (4–6 slots)
├─ Camera anchor (split-screen: left/right)
└─ VFX/SFX anchors
```

### Post-MVP Vehicles (Designed, Not in WMA)

#### **Jeep** (3–4 Players)
- **Seats:** 4
- **Equipment Slots:** 8–12
- **Auto-Fire:** 2–3

#### **Truck (4-Player Mobile Base)**
- **Seats:** 4
- **Interior Stations:** Fuel, Repair, Weapons, Magic, Inventory
- **Equipment Slots:** 20+ (spatial)

---

## ⚙️ Equipment Grid System

**Each vehicle has equipment "slots" = ScriptableObject references**

```yaml
Motorcycle:
  Slots: [Slot_Main, Slot_Mod1, Slot_Mod2]

Quad:
  Slots: [Slot_Main, Slot_Secondary, Slot_Mod1-4]

Equipment Item Types:
  - Weapons (auto-fire, manual, passive)
  - Mods (damage, fire rate, armor, shield, status effects)
  - Consumables (future)
```

---

## 🎁 Equipment UI & Loadout Selection

### Pre-Run Loadout Screen

```
LOADOUT CONFIGURATION
Vehicle: [Quad ▼]
Equipment Slots: 6

[Main] [Secondary] [Armor] [Damage+] [Slow] [Empty]

Selected: Light Rifle
├─ Damage: 10 HP/shot
├─ Fire Rate: 10 shots/sec
└─ DPS: 100 HP/sec

Cost: 50 Scrap / 10 Tech ✅
[Cancel] [Random] [Run Ready →]
```

**Interaction:** Click slot → show available equipment → equip

---

## 📊 Equipment Balance (WMA MVP)

### Starter Loadout (Motorcycle)
- Main Weapon: Light Rifle (balanced)
- Mods: None

### Unlock Progression

| Unlock | Cost | Requirement |
|--------|------|-------------|
| Laser Rifle | 75 Scrap | 1 run |
| Armor Plating | 50 Scrap | 2 runs |
| Damage Boost | 100 Scrap | 3 runs |
| Rocket Launcher | 30 Tech | 5 runs |
| Energy Shield | 50 Tech | 10 runs |
| Elite Mod (Stun) | 75 Tech | Defeat Gold Goblin |

---

## 🔫 Weapon Damage Scaling Example

| Enemy | Light | Laser | Rockets | Notes |
|-------|-------|-------|---------|-------|
| Boar (150 HP) | 4 hits | 3 hits | 1 hit | Tanky |
| Hyena (60 HP) | 2 hits | 1 hit | 1 hit | Fragile |
| Vulture (100 HP) | 3 hits | 2 hits | 1 hit | Evasive |
| Ape (250 HP) | 6 hits | 5 hits | 2 hits | Very Tanky |

---

## 🎮 Vehicle Controls & Input Mapping

### Motorcycle (Solo)
```
Movement: WASD / Left Stick
Rotate: Mouse / Right Stick
Fire Auto: Space / Button South
Fire Manual: E / Button East
Interact: F / Button West
Menu: Escape / Start
```

### Quad (Driver + Gunner)
```
DRIVER:
  Movement: WASD
  Fire Auto: Space (if no gunner)

GUNNER:
  Turret Aim: Mouse / Right Stick
  Fire Main: LMB / Right Trigger
  Fire Mod: RMB / Left Trigger
```

---

## ⚙️ Vehicle Controller Implementation

**Kinematic Movement (Recommended):**

```csharp
public class VehicleController : MonoBehaviour
{
    public float maxSpeed = 7f;
    public float acceleration = 5f;
    public float rotationSpeed = 120f;
    public float damping = 0.95f;
    
    private Vector3 currentVelocity;
    
    public void Move(Vector2 input)
    {
        currentVelocity += (Vector3)input * acceleration * Time.deltaTime;
        currentVelocity = Vector3.ClampMagnitude(currentVelocity, maxSpeed);
        currentVelocity *= damping;
        transform.position += currentVelocity * Time.deltaTime;
    }
}
```

---

## 🛡️ Vehicle Durability System

**Simple Armor Model (WMA MVP):**

```csharp
public class VehicleHealth : MonoBehaviour
{
    public int maxArmor = 100;
    public int currentArmor;
    
    public void TakeDamage(int amount)
    {
        currentArmor -= amount;
        if (currentArmor <= 0)
            OnVehicleDestroyed();
    }
    
    public void RepairArmor(int amount)
    {
        currentArmor = Mathf.Min(currentArmor + amount, maxArmor);
    }
}
```

**Armor Upgrade Path:**
- Armor Plating Mod: +25 max armor per upgrade
- Repair Kit (Consumable): +50 armor mid-run
- Vehicle Tier: Quad (150 armor) vs. Motorcycle (100 armor)

---

## ✅ WMA Vehicle Checklist

- [x] Motorcycle controller + camera
- [x] Quad controller + dual seats
- [x] Equipment grid UI (mockup)
- [x] Auto-fire hardpoint system
- [x] Manual weapon slot
- [x] Split-screen input handling
- [x] Armor/durability model (simple)

---

*Version 1.0 – January 2025*