# Localization – German & English

**Version:** 1.0  
**Scope:** Dual-language (DE/EN) UI, HUD, tooltips, VO pipeline  
**Architecture:** Unity Localization package + CSV export/import

---

## 🌐 Localization Strategy

### Phase 1: Text (WMA MVP)
- All UI strings translated (buttons, menus, HUD)
- German preferred, English fallback
- No voice acting yet (infrastructure ready)

### Phase 2: Voice-Over (Post-MVP)
- German TTS (Piper, free)
- English TTS (Google or open-source)
- Auto-generate on demand or pre-record

### Phase 3: Full VO (Later)
- Professional voice actors (German + English)
- Lip-sync animations (if needed)

---

## 📋 String Tables (Unity Localization)

### Table Structure

```
Assets/Localization/
├─ Strings_UI_EN.asset        (English UI)
├─ Strings_UI_DE.asset        (German UI)
├─ Strings_HUD_EN.asset       (English HUD)
├─ Strings_HUD_DE.asset       (German HUD)
├─ Strings_Menu_EN.asset      (English menu)
├─ Strings_Menu_DE.asset      (German menu)
└─ Strings_VO_EN.asset        (English voice lines)
└─ Strings_VO_DE.asset        (German voice lines)
```

### Example String Table (UI)

| Key | English | German | Context |
|-----|---------|--------|---------|
| `ui.button.start` | Start | Start | Main menu button |
| `ui.button.quit` | Quit | Beenden | Main menu button |
| `ui.button.settings` | Settings | Einstellungen | Main menu button |
| `ui.menu.language` | Language | Sprache | Settings menu |
| `ui.menu.volume` | Master Volume | Hauptlautstärke | Settings menu |

### Example String Table (HUD)

| Key | English | German | Context |
|-----|---------|--------|---------|
| `hud.health` | Health | Gesundheit | HUD display |
| `hud.armor` | Armor | Panzerung | HUD display |
| `hud.enemies` | Enemies | Feinde | Enemy counter |
| `hud.time` | Time | Zeit | Timer |
| `hud.extraction` | Extraction Point | Evakuierungspunkt | Objective |

### Example String Table (Menu)

| Key | English | German | Context |
|-----|---------|--------|---------|
| `menu.main.title` | HORDE ARENA | HORDE ARENA | Main menu title |
| `menu.main.subtitle` | Mutant Hordes. Makeshift Vehicles. | Mutanten-Horden. Provisorische Fahrzeuge. | Main menu subtitle |
| `menu.loadout.vehicle` | Vehicle | Fahrzeug | Loadout screen |
| `menu.loadout.equipment` | Equipment | Ausrüstung | Loadout screen |
| `menu.summary.time` | Time Survived | Überlebenszeit | Run summary |

---

## 🎮 Glossary (Terminology Consistency)

**Critical Terms (must match exactly in all translations):**

| English | German | Context |
|---------|--------|---------|
| Scrap | Schrott | Currency |
| Tech | Tech-Komponenten | Currency |
| Extraction | Evakuierung | Game mechanic |
| Horde | Horde | Enemy group |
| Boar Brute | Eber-Koloss | Enemy type |
| Hyena Scout | Hyänen-Späher | Enemy type |
| Vulture Mutant | Geier-Mutant | Enemy type |
| Ape Thrasher | Affen-Peiniger | Enemy type |
| Gold Goblin | Gold-Kobold | Elite enemy |

---

## 🔤 Implementation (Unity Localization)

### Setup

```csharp
using UnityEngine.Localization;

public class LocalizationManager : MonoBehaviour
{
    public static LocalizationManager Instance { get; private set; }
    
    private void Awake()
    {
        Instance = this;
        DontDestroyOnLoad(gameObject);
    }
    
    public void SetLanguage(string locale)
    {
        // "en" or "de"
        LocalizationSettings.SelectedLocale = 
            LocalizationSettings.AvailableLocales.GetLocale(locale);
        
        // Refresh UI
        FindObjectOfType<Canvas>().enabled = false;
        FindObjectOfType<Canvas>().enabled = true;
    }
    
    public string GetLocalizedString(string key)
    {
        return LocalizationSettings.StringDatabase.GetLocalizedString(
            "Strings_UI", key);
    }
}
```

### Usage in UI

```csharp
using UnityEngine.Localization.Components;

public class MainMenu : MonoBehaviour
{
    public LocalizeStringEvent startButtonText;
    
    private void Start()
    {
        // Auto-localize button text
        startButtonText.StringReference.TableEntryReference = "ui.button.start";
        // Displays "Start" (EN) or "Start" (DE)
    }
}
```

### Dynamic String with Variables

```csharp
string formattedString = LocalizationSettings.StringDatabase
    .GetLocalizedString("hud.enemies", new LocalizationVariables 
    {
        { "count", enemyCount.ToString() }
    });
// Result: "Enemies: 47" (EN) or "Feinde: 47" (DE)
```

---

## 📝 CSV Export/Import

### Export Process

1. Unity Localization → Export all tables as CSV
2. Send to translators (or use for TTS pipeline)
3. Receive translated CSV back
4. Re-import to Unity

### CSV Format

```csv
Key,Context,English,German
ui.button.start,Main menu,Start,Start
ui.button.quit,Main menu,Quit,Beenden
hud.health,HUD display,Health,Gesundheit
```

---

## 🎤 TTS Pipeline (Voice-Over, Post-MVP)

### Infrastructure Ready

**Goal:** Support automatic voice generation without code changes

### German TTS (Piper)

**Setup:**
```bash
pip install piper-tts
piper --model de_DE-thorsten-high --output_file German_Enemies.wav
```

**Usage:**
```csharp
void GenerateGermanVO()
{
    // Iterate all string tables with VO key
    foreach (string key in voKeys)
    {
        string germanText = LocalizationSettings.StringDatabase
            .GetLocalizedString("Strings_VO", key, 
                LocalizationSettings.AvailableLocales.GetLocale("de"));
        
        // Call Piper to generate audio
        PiperTTS.GenerateAudio(germanText, $"Audio/VO_DE/{key}.wav");
    }
}
```

### English TTS (Google Cloud or local)

**Fallback:** Use Piper English voice if no Google Cloud

---

## ✅ Localization Checklist

- [ ] Create all string tables (UI, HUD, Menu, VO)
- [ ] Translate UI to German
- [ ] Translate HUD to German
- [ ] Create glossary (consistency doc)
- [ ] Setup LocalizationManager (singleton)
- [ ] Update all UI components (use LocalizeStringEvent)
- [ ] Test language switching
- [ ] Test German text doesn't overflow UI
- [ ] Export CSV for TTS pipeline
- [ ] Test VO generation (post-MVP)
- [ ] Add language selection to settings menu
- [ ] Verify all text is readable at 1920×1080

---

*Version 1.0 – January 2025*