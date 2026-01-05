# Data Model – ScriptableObjects & Configuration

**Version:** 1.0  
**Purpose:** Define all data containers for game configuration  
**Principle:** Data-driven, inspector-friendly, no hardcoded values

---

## 🎯 ScriptableObject Architecture

### Hierarchy

```
Data/
├─ Vehicles/
│  ├─ motorcycle.asset
│  └─ quad.asset
├─ Enemies/
│  ├─ boar_brute.asset
│  ├─ hyena_scout.asset
│  ├─ vulture_mutant.asset
│  └─ ape_thrasher.asset
├─ Equipment/
│  ├─ Weapons/
│  │  ├─ laser_rifle.asset
│  │  └─ rocket_launcher.asset
│  └─ Mods/
│     ├─ armor_plating.asset
│     └─ damage_boost.asset
├─ Waves/
│  ├─ wave_easy.asset
│  ├─ wave_normal.asset
│  └─ wave_hard.asset
└─ Loot/
   └─ loot_default_table.asset
```

---

## 🚗 Vehicle Data

**Script: `VehicleData.cs`**

```csharp
[CreateAssetMenu(menuName = "Horde/Vehicle/VehicleData")]
public class VehicleData : ScriptableObject
{
    [Header("Identity")]
    public string vehicleId;
    public string displayName;
    public GameObject modelPrefab;
    
    [Header("Movement")]
    public float maxSpeed = 7f;
    public float acceleration = 5f;
    public float rotationSpeed = 120f;
    public float damping = 0.95f;
    
    [Header("Combat")]
    public int equipmentSlots = 3;
    public int maxArmor = 100;
    public HardpointData[] hardpoints;
    
    [Header("Seats")]
    public int seatCount = 1;
    public SeatData[] seats;
}

[System.Serializable]
public class HardpointData
{
    public string name; // HP_AutoFire_Front
    public Transform anchor;
    public bool rotatable;
}

[System.Serializable]
public class SeatData
{
    public string role; // "Driver", "Gunner", "Passenger"
    public Vector3 localPosition;
    public string inputScheme;
}
```

---

## 👹 Enemy Data

**Script: `EnemyData.cs`**

```csharp
[CreateAssetMenu(menuName = "Horde/Enemy/EnemyData")]
public class EnemyData : ScriptableObject
{
    [Header("Identity")]
    public string enemyId;
    public string displayName;
    public GameObject modelPrefab;
    
    [Header("Stats")]
    public int maxHealth = 100;
    public float speed = 2f;
    public float attackDamage = 10;
    public float attackRange = 2f;
    public float detectionRange = 30f;
    
    [Header("Behavior")]
    public EnemyType archetype; // Melee, Ranged, etc.
    public float knockbackResistance = 0.5f;
    public bool canDodge = false;
    
    [Header("Loot")]
    public int scrapDropValue = 10;
    public float techDropChance = 0.1f;
    
    [Header("Audio/VFX")]
    public string vfxDeathPrefab;
    public string sfxDeathClip;
}

public enum EnemyType
{
    MeleeTank,
    RangedGlass,
    AirEvasive,
    MeleeAoE
}
```

---

## ⚙️ Equipment Data

**Script: `EquipmentData.cs`**

```csharp
[CreateAssetMenu(menuName = "Horde/Equipment/EquipmentData")]
public class EquipmentData : ScriptableObject
{
    [Header("Identity")]
    public string equipmentId;
    public string displayNameKey; // Localization key
    public Sprite icon;
    
    [Header("Type & Rarity")]
    public EquipmentType type; // Weapon, Mod, Consumable
    public Rarity rarity; // Common, Uncommon, Rare, Epic
    
    [Header("Stats")]
    public float damageMultiplier = 1f;
    public float fireRateMultiplier = 1f;
    public int armorBoost = 0;
    public string[] statusEffects; // "stun", "burn", "slow"
    
    [Header("Cost")]
    public int costScrap = 0;
    public int costTech = 0;
    
    [Header("Unlock")]
    public int requiredLevel = 0;
    public string requiredVehicle = ""; // Empty = all vehicles
    
    [Header("Behavior")]
    public string weaponPrefabPath;
    public string vfxPrefabPath;
}

public enum EquipmentType { Weapon, Mod, Consumable }
public enum Rarity { Common, Uncommon, Rare, Epic }
```

---

## 🌊 Wave Rules Data

**Script: `WaveRules.cs`**

```csharp
[CreateAssetMenu(menuName = "Horde/Waves/WaveRules")]
public class WaveRules : ScriptableObject
{
    [Header("Timing")]
    public float waveDurationSeconds = 60f;
    public float baseSpawnCount = 5;
    
    [Header("Difficulty Curve")]
    public DifficultyStage[] stages; // Time-based progression
    
    [Header("Enemy Distribution")]
    public EnemySpawnWeight[] enemyWeights;
    
    [Header("Elite Spawn")]
    public float eliteSpawnChance = 0.005f;
    public float goldGoblinChance = 0.001f;
}

[System.Serializable]
public class DifficultyStage
{
    public float timeMinutes;
    public float spawnMultiplier = 1f;
    public float[] typeDistribution; // Per enemy archetype
}

[System.Serializable]
public class EnemySpawnWeight
{
    public EnemyData enemy;
    public float weight = 1f;
}
```

---

## 🎁 Loot Table Data

**Script: `LootTable.cs`**

```csharp
[CreateAssetMenu(menuName = "Horde/Loot/LootTable")]
public class LootTable : ScriptableObject
{
    public LootEntry[] entries;
    
    public LootEntry RollLoot(System.Random seed)
    {
        float roll = (float)seed.NextDouble();
        float cumulative = 0f;
        
        foreach (var entry in entries)
        {
            cumulative += entry.dropChance;
            if (roll <= cumulative)
                return entry;
        }
        
        return entries[entries.Length - 1];
    }
}

[System.Serializable]
public class LootEntry
{
    public enum LootType { Scrap, Tech, Equipment }
    public LootType type;
    
    public EquipmentData equipment; // If type == Equipment
    public int scrapAmount;
    public int techAmount;
    public float dropChance = 0.2f; // Percentage
}
```

---

## 💾 Save Data Structure

**Script: `SaveData.cs`**

```csharp
[System.Serializable]
public class PlayerSave
{
    public int scrap;
    public int tech;
    public List<string> unlockedVehicles = new();
    public List<RunRecord> runHistory = new();
    public GameSettings settings = new();
    public long lastSaveTime;
}

[System.Serializable]
public class RunRecord
{
    public string runId;
    public int durationSeconds;
    public int enemiesKilled;
    public int lootCollected;
    public string vehicleUsed;
    public long timestamp;
}

[System.Serializable]
public class GameSettings
{
    public string language = "en";
    public float masterVolume = 1f;
    public float sfxVolume = 0.8f;
    public float musicVolume = 0.6f;
    public Dictionary<string, int> keyBindings = new();
}
```

---

## 🔍 Status Effect Data

**Script: `StatusEffectData.cs`**

```csharp
[CreateAssetMenu(menuName = "Horde/StatusEffect/StatusEffectData")]
public class StatusEffectData : ScriptableObject
{
    public string effectId;
    public string displayNameKey;
    
    [Header("Duration")]
    public float durationSeconds = 3f;
    public bool isInstant = false;
    
    [Header("Effect")]
    public StatusEffectType type;
    public float intensity = 1f; // Stun duration, slow amount, burn damage, etc.
    
    [Header("VFX")]
    public string vfxPrefabPath;
}

public enum StatusEffectType
{
    Stun,       // Freezes enemy for duration
    Slow,       // Reduces speed by intensity
    Burn,       // Damage over time
    Knockback,  // Applied once
    Poison,     // DoT similar to burn
}
```

---

## 🔧 Configuration Manager

**Script: `GameConfig.cs` (Singleton)**

```csharp
public class GameConfig : MonoBehaviour
{
    public static GameConfig Instance { get; private set; }
    
    public VehicleData[] vehicles;
    public EnemyData[] enemies;
    public EquipmentData[] equipment;
    public WaveRules waveRules;
    public LootTable lootTable;
    
    private void Awake()
    {
        if (Instance != null && Instance != this)
        {
            Destroy(gameObject);
            return;
        }
        Instance = this;
        DontDestroyOnLoad(gameObject);
    }
    
    public VehicleData GetVehicle(string id) 
        => System.Array.Find(vehicles, v => v.vehicleId == id);
    
    public EnemyData GetEnemy(string id) 
        => System.Array.Find(enemies, e => e.enemyId == id);
}
```

---

## ✅ Setup Checklist

- [ ] Create all .cs files in Assets/Code/Data/
- [ ] Create ScriptableObject instances for each vehicle type
- [ ] Create instances for all 4 enemy archetypes
- [ ] Create instances for 4–6 equipment items
- [ ] Create wave difficulty presets (Easy, Normal, Hard)
- [ ] Setup loot drop table with balanced probabilities
- [ ] Assign all prefabs + references in inspector
- [ ] Test loading data via GameConfig singleton

---

*Version 1.0 – January 2025*