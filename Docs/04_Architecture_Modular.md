# Architecture – Modular Systems Design

**Version:** 1.0 | **Principle:** Hot-swappable systems, data-driven, minimal coupling

---

## 🏗️ Project Structure

```
HordeArena/
├─ Docs/ (complete documentation set)
├─ Code/
│  ├─ Core/               (Horde.Core assembly)
│  │  ├─ Vehicle/
│  │  ├─ Enemy/
│  │  ├─ Weapons/
│  │  ├─ HordeDirector/
│  │  ├─ Extraction/
│  │  ├─ Camera/
│  │  └─ Loot/
│  ├─ Data/               (Horde.Data assembly)
│  │  ├─ Equipment/
│  │  ├─ Enemies/
│  │  ├─ Waves/
│  │  └─ Save/
│  ├─ UI/                 (Horde.UI assembly)
│  │  ├─ EquipmentGrid.cs
│  │  ├─ HUDController.cs
│  │  └─ MainMenu.cs
│  ├─ Tools/              (Horde.Tools, Editor)
│  └─ Tests/              (Horde.Tests)
├─ Prefabs/
│  ├─ Vehicles/
│  ├─ Enemies/
│  ├─ Weapons/
│  ├─ UI/
│  └─ Loot/
├─ Scenes/
├─ Assets/ (art, audio, etc.)
└─ Settings/
```

---

## 🔌 Core Systems (Data-Driven)

### 1. Vehicle System

**Base Class:**
```csharp
public class VehicleController : MonoBehaviour
{
    public VehicleData vehicleData;
    public float currentSpeed { get; private set; }
    
    public void Move(Vector2 input) { ... }
    public void RotateTo(Vector2 direction) { ... }
    public void EquipWeapon(EquipmentData equipment) { ... }
}
```

### 2. Enemy System

**Base Class:**
```csharp
public class EnemyAI : MonoBehaviour
{
    public EnemyData enemyData;
    protected StateMachine stateMachine;
    
    protected void Chase() { ... }
    protected void Attack() { ... }
    protected void Die() { ... }
}
```

### 3. Weapon System

```csharp
public abstract class WeaponBase : MonoBehaviour
{
    public EquipmentData equipmentData;
    public abstract void Fire();
    public abstract void UpdateAim();
}

public class AutoFireWeapon : WeaponBase { ... }
public class ManualWeapon : WeaponBase { ... }
```

### 4. Horde Director

```csharp
public class HordeDirector : MonoBehaviour
{
    public WaveRules waveRules;
    public SpawnPool enemyPool;
    
    public void Update() { /* spawning logic */ }
}
```

### 5. Save System

```csharp
public class SaveManager : MonoBehaviour
{
    public static void SaveGame(PlayerSave data) { ... }
    public static PlayerSave LoadGame() { ... }
}
```

---

## 🧩 Prefab Hierarchy Standards

### Vehicle Prefab

```
Motorcycle (Root)
├─ Visuals
│  ├─ MotorcycleBody (SkinnedMeshRenderer)
│  └─ Wheels (MeshRenderer)
├─ Colliders
│  └─ BodyCollider (CapsuleCollider, kinematic)
├─ Hardpoints
│  ├─ HP_AutoFire_Front
│  └─ HP_ManualWeapon_Rear
├─ VFX_Anchors
│  ├─ VFX_DustTrail
│  └─ VFX_ImpactPoint
├─ SFX_Anchors
│  ├─ SFX_Engine
│  └─ SFX_Impact
├─ Camera_Anchor
└─ [Scripts] VehicleController, VehicleHealth, EquipmentMounter
```

### Enemy Prefab

```
BoarBrute (Root)
├─ Visuals
│  ├─ SkinnedMesh (rigged)
│  └─ Decals
├─ Colliders
│  └─ HitBox (CapsuleCollider)
├─ VFX_Anchors
├─ SFX_Anchors
└─ [Scripts] EnemyAI, EnemyHealth, BoarBruteAI
```

---

## 🔄 Object Pooling Strategy

**For high-frequency spawning (projectiles, effects):**

```csharp
public class ObjectPool<T> : MonoBehaviour where T : Component
{
    private Queue<T> available = new();
    private HashSet<T> inUse = new();
    
    public T Get()
    {
        return available.Count > 0 ? available.Dequeue() : Instantiate(prefab);
    }
    
    public void Return(T obj)
    {
        obj.gameObject.SetActive(false);
        available.Enqueue(obj);
    }
}
```

---

## 📊 ScriptableObject Registry

```
Assets/Data/
├─ Vehicles/
│  ├─ motorcycle.asset
│  └─ quad.asset
├─ Enemies/
│  ├─ boar_brute.asset
│  ├─ hyena_scout.asset
│  ├─ vulture_mutant.asset
│  └─ ape_thrasher.asset
├─ Weapons/
│  ├─ laser_rifle.asset
│  └─ rocket_launcher.asset
├─ Mods/
│  ├─ armor_plating.asset
│  └─ damage_boost.asset
├─ Waves/
│  └─ WaveDifficultyNormal.asset
└─ Loot/
   └─ DefaultLootTable.asset
```

---

## ✅ Architecture Checklist

- [x] All systems use ScriptableObjects
- [x] Prefabs follow hierarchy standard
- [x] No hardcoded values (data-driven)
- [x] Object pooling for projectiles, VFX, enemies
- [x] Systems loosely coupled (via events)
- [x] Assembly Definitions for fast compile
- [x] Systems easy to replace

---

*Version 1.0 – January 2025*