# Giants of Earth — Mobile AR + Virtual Explorer Architecture

## Product decisions

- Primary device: mobile phones.
- Experiences: a virtual 3D explorer and an AR camera mode in one website.
- AR scale: true estimated real-world scale, locked by default.
- Placement: support both tap-to-place and automatic placement, using whichever modes the device's AR runtime exposes. Do not fake unsupported placement modes.
- Virtual environment: real-world settings, not fantasy environments. Use grounded landscapes and recognizable natural or built surroundings appropriate to the selected animal; keep a level, measured comparison clearing around the specimen.
- Desktop: retain the virtual 3D explorer; explain when AR is unavailable.

## Architecture

### Shared specimen catalogue
Each animal record should carry:
- Stable ID, common and scientific names, taxonomic group, era and habitat.
- Estimated length, height/shoulder/hip height, and measurement definitions.
- Source URL, source date, estimate range, confidence/uncertainty and notes.
- GLB model path; optional USDZ path for Apple Quick Look.
- Model author, licence, attribution and asset validation status.
- Model forward axis, up axis, units, ground-contact offset and calibration dimensions.

### Virtual explorer
- Three.js remains the interactive 3D renderer.
- It consumes the shared specimen catalogue and GLB assets.
- Habitat scene, lighting, camera framing and scale references are selected by specimen.
- Controls must be touch-friendly and work with keyboard/mouse on desktop.

### AR experience
- Google model-viewer is the initial cross-platform AR presentation layer.
- Android: offer WebXR or Scene Viewer when supported.
- iPhone/iPad: offer AR Quick Look using a validated USDZ asset when available.
- Use browser feature detection and show a clear fallback rather than promising AR on unsupported devices.
- Request camera/AR permissions only after the user explicitly launches AR.
- True scale is locked. Do not arbitrarily resize the model to fit the viewport.
- Surface tap placement and automatic placement are offered only where the selected AR runtime supports them.

### Asset validation
A GLB is not automatically a real-world-scale model. Before AR activation:
1. Confirm the source and licence allow use.
2. Inspect model units, axes, orientation and bounding dimensions.
3. Compare its dimensions with the specimen record.
4. Correct ground contact and pivot.
5. Test on an Android ARCore device and an iPhone with Quick Look.
6. Record the calibration method and uncertainty.

## Current implementation stage

- Product decisions confirmed: true-scale AR, both placement methods where supported, and real-world virtual settings.
- The virtual explorer now uses a procedural outdoor landscape with rolling terrain, trees, rocks and a level central comparison clearing.
- AR readiness is explicitly blocked until an asset has passed scale and orientation validation; file presence alone is not enough.

- Existing Three.js virtual explorer retained.
- Experience switcher and AR screen scaffold added.
- AR screen checks for the selected GLB before showing a launchable model.
- The current T. rex GLB is not yet present in the repository; therefore AR remains unavailable until a verified model is uploaded and calibrated.
- Other animals do not yet have AR-ready model assets.
- This is a scaffold, not a claim that AR has been tested on physical devices.

## Planned milestones

1. Source and validate a licensed T. rex GLB (and USDZ counterpart if licence and conversion permit).
2. Validate model scale/orientation and test tap placement and automatic placement on physical Android/iPhone devices where supported.
3. Expand real-world virtual settings into habitat-appropriate scenes and refine touch controls.
4. Add calibrated assets for the remaining animals.
5. Add scientific measurement ranges, source citations and accessible fallback comparisons.
