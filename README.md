# Giants of Earth

An immersive 3D scale-comparison experience for dinosaurs, extinct mammals, and modern animals.

## Project status

**Milestone 1 — 3D scale-comparison foundation**

The current prototype includes:
- A Three.js 3D scene with orbit, zoom, and pan controls.
- A procedural real-world outdoor setting with rolling terrain, trees, rocks and a level comparison clearing.
- A procedural Tyrannosaurus rex, human reference, and 15-metre building.
- Selectable animal profiles with approximate length and height data.
- A scale-aware ground grid and measurement guide.

> Measurements are illustrative estimates for this prototype, not a substitute for specimen-specific scientific data. Model proportions are placeholders and will be refined as verified 3D assets and references are added.

## Run locally

Because this project uses JavaScript modules, run it through a local web server (not by double-clicking index.html).

For example, with Python installed:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

You can also use the VS Code **Live Server** extension.

## Project structure

```text
giants-of-earth/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── animals.js
│   └── main.js
└── README.md
```

## Technology

- HTML, CSS, JavaScript
- Three.js
- GLB / glTF (planned for detailed animal assets)
- GitHub Pages (planned for public hosting)

## Product direction: Mobile AR + Virtual Explorer

Giants of Earth is being developed as one mobile-first website with two experiences: a Three.js virtual explorer and an augmented-reality camera mode. AR uses fixed estimated real-world scale by default. Placement methods depend on device support. See [ARCHITECTURE.md](./ARCHITECTURE.md) for the implementation plan and compatibility strategy.

## Next milestones

1. Finish the mobile-first experience switcher and AR screen scaffold.
2. Source and validate a licensed T. rex GLB (and USDZ for iPhone Quick Look where available).
3. Test tap-to-place and automatic AR placement where supported, plus true-scale calibration on physical Android and iPhone devices.
4. Expand habitat-aware real-world virtual scenes and touch-friendly controls.
5. Add calibrated models and documented measurements for the remaining animals.

## Scientific data policy

Every animal record should eventually include its measurement type, source, uncertainty/range where appropriate, and notes about how the estimate was obtained. Avoid presenting uncertain estimates as exact values.


## Deployment

The site is deployed to GitHub Pages using the GitHub Actions workflow in `.github/workflows/deploy.yml`.
