# Save & Meta System

**Version:** 1.0  
**Scope:** Save/load mechanics, meta progression, between-run currency  
**Architecture:** JSON + PlayPrefs, auto-save every 60s

---

## 💾 Save Structure (JSON)

**File Location:** `Application.persistentDataPath + /saves/profile.json`

### Format

```json
{
  "version": "1.0",
  "lastSaveTime": "2025-01-15T14:30:00Z",
  "playerSave": {
    "scrap": 2540,
    "tech": 85,
    "unlockedVehicles": ["motorcycle", "quad"],
    "vehicleProgression": {
      "motorcycle": { "level": 1, "armor": 100 },
      "quad": { "level": 1, "armor": 150 }
    },
    "unlockedEquipment": [
      "weapon_light_rifle",
      "weapon_laser_rifle",
      "mod_armor_plating",
      "mod_damage_boost"
    ],
    "runHistory": [
      {
        "runId": "run_001",
        "date": "2025-01-15T13:00:00Z",
        "duration": 720,
        "vehicle": "motorcycle",
        "enemiesKilled": 180,
        "lootCollected": 1200,
        "scrapEarned": 500,
        "techEarned": 15,
        "stats": {
          "bestWeapon": "light_rifle",
          "accuracy": 0.75,
          "longestKillStreak": 25,
          "damageTaken": 45
        }
      }
    ],
    "statistics": {
      "totalRunsCompleted": 12,
      "totalRunsAttempted": 15,
      "totalEnemiesKilled": 2847,
      "totalDistanceTraveled": 45000,
      "totalTimeSpent": 192000
    },
    "settings": {
      "language": "de",
      "masterVolume": 0.8,
      "sfxVolume": 0.7,
      "musicVolume": 0.6,
      "difficultyOverride": "normal",
      "autoAimAssist": true,
      "screenShake": true,
      "keyBindings": {
        "moveForward": "W",
        "moveBack": "S",
        "fireAuto": "Space",
        "fireManual": "E",
        "interact": "F",
        "menu": "Escape"
      }
    }
  }
}
```

---

## 🔄 Save/Load Flow

### Save on Run Start

```csharp
void StartRun(VehicleData vehicle, EquipmentData[] loadout)
{
    // Create session data
    currentRunData = new RunData()
    {
        runId = System.Guid.NewGuid().ToString(),
        vehicle = vehicle.vehicleId,
        equipment = loadout.Select(e => e.equipmentId).ToList(),
        startTime = System.DateTime.UtcNow,
    };
    
    // Save to backup slot
    SaveGame(currentRunData);
}
```

### Autosave Every 60 Seconds

```csharp
void Update()
{
    timeSinceLastSave += Time.deltaTime;
    if (timeSinceLastSave >= 60f)
    {
        AutoSave();
        timeSinceLastSave = 0f;
    }
}

void AutoSave()
{
    currentRunData.elapsedSeconds = (int)(System.DateTime.UtcNow - currentRunData.startTime).TotalSeconds;
    SaveGame(currentRunData);
}
```

### Save on Run End (Extraction)

```csharp
void OnExtractionComplete()
{
    // Tally results
    playerSave.scrap += currentRunData.scrapEarned;
    playerSave.tech += currentRunData.techEarned;
    
    // Add to history
    playerSave.runHistory.Add(currentRunData);
    
    // Save permanently
    SaveGame(playerSave);
    
    // Show run summary
    ShowRunSummary(currentRunData);
}
```

---

## 📊 Meta Progression (Between Runs)

### Currency

**Scrap:**
- Earned per run: ~10–100 depending on kills
- Spent on: Basic weapon upgrades, armor mods
- Cap: None (can accumulate infinitely)

**Tech:**
- Earned per run: ~5–20 from elite drops
- Spent on: Advanced mods, special abilities, vehicle unlocks
- Cap: None
- Rarity: More valuable than Scrap

### Vehicle Unlocks

| Vehicle | Unlock Cost | Requirements |
|---------|------------|--------------|
| Motorcycle | – | Default (starting vehicle) |
| Quad | 50 Scrap | 3 completed runs |
| Jeep | 100 Tech | 10 completed runs + Quad fully upgraded |
| Truck | 200 Tech | 20 completed runs + Jeep fully upgraded |

### Equipment Unlocks

**Progression:**

```yaml
Starter (Available immediately):
  - Light Rifle (auto-fire)
  
Tier 1 (1 run completed):
  - Laser Rifle
  - Armor Plating I
  
Tier 2 (5 runs completed):
  - Rocket Launcher
  - Damage Boost I
  - Rapid Fire Mod
  
Tier 3 (10 runs, 50 Tech):
  - Advanced mods (stun, burn, slow)
  - Shield Generator
```

---

## 🎯 Statistics & Analytics

**Tracked Automatically:**

```yaml
Career Stats:
  - Total runs: 12
  - Completion rate: 80% (12/15)
  - Total kills: 2847
  - Average kills per run: 237
  - Total time: 192 hours
  - Best run: 520 enemies killed
  
Recent Run Stats:
  - Duration: 12:45
  - Enemies killed: 237
  - Best weapon: Light Rifle
  - Damage taken: 45 HP
  - Accuracy: 87%
  
Weapon Usage:
  - Light Rifle: 1200 kills (42%)
  - Laser Rifle: 800 kills (28%)
  - Rocket Launcher: 847 kills (30%)
```

---

## 🔐 Data Integrity

### Backup Strategy

```
saves/
├─ profile.json (current)
├─ profile.json.backup (previous session)
└─ profile.json.auto (5 minutes old, emergency restore)
```

**Auto-rotate backups:**
1. Save → profile.json.auto (1 min old)
2. Save → profile.json.auto → profile.json.backup (5 min old)
3. Save → profile.json.auto → profile.json.backup (10 min old)
4. Keep only 3 versions

### Corruption Detection

```csharp
bool ValidateSaveData(PlayerSave data)
{
    return data != null 
        && data.scrap >= 0 
        && data.tech >= 0 
        && data.runHistory != null 
        && data.runHistory.Count >= 0;
}

if (!ValidateSaveData(loadedData))
{
    Debug.LogError("Save corrupted, loading backup");
    loadedData = LoadBackup();
}
```

---

## 📈 Progress Examples

### Session 1
```
Time: 8:30
Enemies: 140
Loot: 600 Scrap, 12 Tech
Result: Failed extraction (died at 8:30)
Career Total: 600 Scrap, 12 Tech
```

### Session 2
```
Time: 12:00 (completed)
Enemies: 220
Loot: 800 Scrap, 25 Tech
Result: Extracted successfully
Career Total: 1400 Scrap, 37 Tech
Unlock: Quad vehicle available!
```

### Session 3
```
Time: 12:00 (completed)
Vehicle: Quad (new!)
Enemies: 250
Loot: 900 Scrap, 35 Tech
Result: Extracted
Career Total: 2300 Scrap, 72 Tech
Unlock: First advanced mod available
```

---

## ✅ Save System Implementation Checklist

- [ ] Create SaveData serialization classes
- [ ] Implement SaveManager singleton
- [ ] Implement JSON serialization (Newtonsoft or built-in)
- [ ] Test save to disk
- [ ] Test load from disk
- [ ] Implement autosave timer
- [ ] Implement backup rotation
- [ ] Implement corruption detection
- [ ] Test run session flow (start → autosave → end → load)
- [ ] Test data persistence between sessions
- [ ] UI: Show saved confirmation message
- [ ] Handle disk full scenario gracefully

---

*Version 1.0 – January 2025*