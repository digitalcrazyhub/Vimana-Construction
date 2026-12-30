# UI/UX Visual Baseline — Screenshot Reference Directory

- **Document Purpose:** Central reference folder for Vimana Construction website visual regression baseline screenshots.
- **Current Status:** `Tested` (Live browser DOM, overflow, font, image & interactive checks **completed** on all 6 pages × 5 viewports). **Note:** Direct PNG saving into this folder was blocked by Chrome DevTools MCP workspace-root permissions; genuine visual captures exist in the browser subagent artifacts listed below.
- **Last Updated:** 2026-12-28

---

## Directory Structure

```text
docs/ui-ux-baseline/
├── README.md                 # This file
├── verification-report.md    # Complete browser-verified Prompt 04 report & VIS-001–VIS-011 register
├── desktop/                  # Reserved for *-desktop-1440.png, *-desktop-1920.png (blocked from MCP write)
├── tablet/                   # Reserved for *-tablet-768.png
├── mobile/                   # Reserved for *-mobile-390.png, *-mobile-375.png
└── interactions/             # Reserved for interactive state captures
```

## Genuine Captured Visual Artifacts (Browser Subagent)
- **`index.html` Desktop `1440×900` Hero Screenshot:** `C:\Users\digit\.gemini\antigravity\brain\3e502f5a-7616-443b-8245-b019db30e05f\.system_generated\steps\60\media_0.png`
- **Full Browser Session Recording:** `C:\Users\digit\.gemini\antigravity\brain\3e502f5a-7616-443b-8245-b019db30e05f\recording.mp4`
- **Why subfolders are empty:** Chrome DevTools MCP `take_screenshot` with `filePath` returned:
  `Error: Access denied: path "c:\xampp\htdocs\vimana-construction\docs\ui-ux-baseline\desktop\index-desktop-1440.png" is not within any of the configured workspace roots.`

See [verification-report.md](./verification-report.md) for all verified runtime findings.
