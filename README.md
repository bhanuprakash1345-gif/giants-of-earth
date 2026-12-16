# Giants of Earth

An immersive 3D scale-comparison experience for dinosaurs, extinct mammals, and modern animals.

## Project status

**Milestone 1 — 3D scale-comparison foundation**

The first prototype includes:
- A Three.js 3D scene with orbit, zoom, and pan controls.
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

## Next milestones

1. Add scientifically sourced animal records and citations.
2. Add detailed GLB models and loading states.
3. Add side-by-side animal comparisons and more real-world references.
4. Improve accessibility, mobile controls, and performance.
5. Publish with GitHub Pages.

## Scientific data policy

Every animal record should eventually include its measurement type, source, uncertainty/range where appropriate, and notes about how the estimate was obtained. Avoid presenting uncertain estimates as exact values.


## Deployment

The site is deployed to GitHub Pages using the GitHub Actions workflow in `.github/workflows/deploy.yml`.
