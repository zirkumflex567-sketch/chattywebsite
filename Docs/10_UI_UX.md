# UI & UX Design

**Version:** 1.0  
**Scope:** HUD, menus, equipment grid, co-op split-screen layout  
**Principle:** Readable at 1920×1080, mobile-friendly design patterns

---

## 🎮 HUD Layout (Ingame)

### Solo Mode (Motorcycle)

```
┌─────────────────────────────────────────────────────────┐
│ HORDE ARENA                                    Time: 3:45 │
├─────────────────────────────────────────────────────────┤
│                                                          │
│                    [   ARENA VIEW  ]                    │
│              (Motorcycle with camera)                   │
│                                                          │
│                                                          │
├─────────────────────────────────────────────────────────┤
│ ❤️ 85/100  🛡️ 75/100  💥 Light Rifle (Auto)            │
│ Enemies: 47     Scrap: 380     Tech: 12                 │
│                                                          │
│ [◄────────────────────────────────────────────────►] ▶ │
│  Extraction Point → 2:15 remaining to board            │
└─────────────────────────────────────────────────────────┘
```

**Elements:**

| Element | Position | Info | Update Freq |
|---------|----------|------|------------|
| **Time** | Top right | Elapsed time | Every 1s |
| **Health** | Bottom left | Vehicle HP | Every frame |
| **Armor** | Bottom left | Vehicle armor | Every frame |
| **Active Weapon** | Bottom left | Name + ammo | Every frame |
| **Enemy Count** | Bottom center | Active enemies | Every frame |
| **Loot Counter** | Bottom center | Scrap + Tech | On pickup |
| **Extraction Timer** | Bottom right | Time to board | Every 1s |

**Font Sizes:**
- Time: 24pt (large, clear)
- Stats: 18pt (readable)
- Enemy count: 16pt (secondary)

### Co-op Mode (Quad, Split-Screen)

```
┌──────────────────────────────────────────────────────────┐
│ Time: 5:20                                               │
├──────────────┬──────────────────────────────────────────┤
│ DRIVER       │ GUNNER                                    │
│ View: Rear   │ View: Elevated (turret angle)            │
│              │                                          │
│  [L-Side     │  [R-Side Arena                           │
│   Arena]     │   View]                                  │
│              │                                          │
│ ❤️ 85/100   │ 💥 Turret: Ready                         │
│ 🛡️ 75/100   │ ⚙️ Cooldown: [▓▓░░░░░░░░] 40%            │
│              │                                          │
│ Enemies: 52  │ Ammo: ♾ (Infinite)                      │
│ Scrap: 380   │                                          │
│ Extraction ▶ │ Extraction ▶                             │
└──────────────┴──────────────────────────────────────────┘
```

**Split-Screen Ratio:** 40% driver / 60% gunner (gunner has more space)

---

## 🎁 Equipment Grid UI

### Loadout Selection Screen

```
LOADOUT CONFIGURATION
═════════════════════════════════════════════════════════

Vehicle: [Quad ▼]
(Motorcycle / Quad / Jeep)

Equipment Slots: 6
┌─────────────────────────────────────────────────────────┐
│ [Main Weapon] [Secondary Weapon] [Armor I] [Damage+15%] │
│ [Slow Mod]    [Status Bar    ]                         │
│ [Empty]       [Empty]                                  │
└─────────────────────────────────────────────────────────┘

Selected: Light Rifle
├─ Damage: 10 HP/shot
├─ Fire Rate: 10 shots/sec
├─ DPS: 100 HP/sec
└─ Description: Balanced auto-fire weapon

Equipment Library (Click to equip):
┌────────────────────────────────────────────────────────┐
│ [Light Rifle] [Laser Rifle] [Rocket Launcher]         │
│ [Shield Mod]  [Armor Plate] [Speed Boost]            │
└────────────────────────────────────────────────────────┘

Cost: 50 Scrap / 10 Tech  ✅ Affordable
Status: ✅ Valid loadout

[Cancel] [Random Loadout] [Run Ready →]
```

**Drag-Drop Interaction:**
- Click slot → show available equipment for that slot
- Click equipment → auto-place in appropriate slot
- Drag equipment → manually place in slot (if compatible)
- Hover equipment → show tooltip with full stats

**Color Coding (Rarity):**
- Gray: Common
- Blue: Uncommon
- Purple: Rare
- Gold: Epic

---

## 📋 Main Menu

```
╔═════════════════════════════════════════════════════════╗
║                                                         ║
║              HORDE ARENA                               ║
║          Mutant Hordes. Makeshift Vehicles.            ║
║                                                         ║
╚═════════════════════════════════════════════════════════╝

[  NEW RUN  ]  (Start fresh, go to loadout)
[  CONTINUE  ]  (Resume last run data, if exists)
[  STATS  ]  (View career statistics)
[  SETTINGS  ]  (Language, audio, keybinds)
[  QUIT  ]

Version 0.1-WMA
```

**Font:** Orbitron (futuristic, large 32pt buttons)

---

## 🏆 Run Summary Screen

```
═════════════════════════════════════════════════════════
                    RUN COMPLETE
═════════════════════════════════════════════════════════

Time Survived: 12:45
Enemies Killed: 237
Total Loot: Scrap 1200, Tech 85

AWARDS:
🔫 Best Weapon: Rocket Launcher (45 kills)
🎯 Accuracy: 87%
💪 MVP Moment: Killed 12 enemies in one slam

Progression:
├─ Scrap earned: +1200
├─ Tech earned: +85
├─ Total career: 5840 Scrap, 340 Tech
└─ Next vehicle unlock: Jeep (100 Tech away)

[  NEXT RUN  ]
[  MENU  ]
```

---

## ⚙️ Settings Menu

```
SETTINGS
═════════════════════════════════════════════════════════

Audio:
├─ Master Volume: [████████░░] 80%
├─ SFX Volume: [██████░░░░] 60%
└─ Music Volume: [████████░░] 80%

Language: [Deutsch ▼]  (Deutsch / English)

Gameplay:
├─ Difficulty: [Normal ▼]  (Easy / Normal / Hard)
├─ Auto-Aim Assist: [ON ▼]  (ON / OFF)
└─ Screen Shake: [ON ▼]

Keybinds:
├─ Move Forward: [W]
├─ Move Back: [S]
├─ Fire Auto: [SPACE]
├─ Fire Manual: [E]
└─ [  Reset to Default  ]

Data:
├─ [  Clear Save Data  ]
└─ [  Export Progress  ]

[  Back  ]
```

---

## 📱 Mobile Layout (Future)

**Vertical Orientation (portrait for 9:16 aspect):**

```
┌─────────────────────────────┐
│ Time: 3:45                  │
├─────────────────────────────┤
│                             │
│      ARENA VIEW             │
│   (Full vertical space)     │
│                             │
├─────────────────────────────┤
│ ❤️ 85/100  🛡️ 75/100        │
│ Enemies: 47  Scrap: 380     │
├─────────────────────────────┤
│ [Weapon] [Fire] [Skills]    │
│ (Bottom action buttons)     │
└─────────────────────────────┘
```

**UI Scaling:** Buttons ≥48px for touch accuracy

---

## 🎨 Color Palette

**HUD Text:**
- Primary text: White (#FFFFFF)
- Secondary text: Light gray (#CCCCCC)
- Warning: Orange (#FF9900)
- Critical: Red (#FF3333)
- Success: Green (#00DD00)

**Equipment Rarity:**
- Common: Gray (#999999)
- Uncommon: Blue (#3366FF)
- Rare: Purple (#9933FF)
- Epic: Gold (#FFCC00)

**Background:**
- Semi-transparent black (0, 0, 0, 0.7)
- Slight glow (bloom effect, URP post-processing)

---

## ✅ UI Implementation Checklist

- [ ] Create HUD Canvas (world space overlay)
- [ ] Implement health/armor display (update every frame)
- [ ] Implement timer (format MM:SS)
- [ ] Implement enemy counter (update on spawn/death)
- [ ] Create equipment grid UI (drag-drop or click-based)
- [ ] Create loadout selection screen
- [ ] Create main menu (navigation system)
- [ ] Create run summary screen
- [ ] Create settings menu
- [ ] Localize all text (DE/EN)
- [ ] Test UI scaling at 1920×1080 (all readable)
- [ ] Test on mobile aspect ratio (future)

---

*Version 1.0 – January 2025*