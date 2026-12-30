# SYLHET CITY LIFE — 3D Engine Foundation

This repository is a browser-based Three.js prototype. This commit adds a modular foundation; it does not turn the project into a finished AAA/GTA-scale game or supply paid/production character assets.

## Modules
- `src/core/AssetManager.js`: cached GLTF/GLB loading, shadow setup and model instantiation. Add licensed models under `assets/models/` and load them by URL.
- `src/core/AnimationSystem.js`: AnimationMixer lifecycle plus procedural animation callbacks.
- `src/physics/PhysicsWorld.js`: lightweight custom gravity, ground contact and AABB collision foundation. This is not a replacement for Rapier/PhysX.
- `src/world/WorldStreamer.js`: grid-based chunk activation/deactivation around the player, with geometry/material disposal.
- `src/core/GameRuntime.js`: coordinates the systems.

## Runtime integration
The existing playable prototype remains the current entry point. The new modules are loaded alongside it and the world-streaming/animation/physics runtime is ticked from the main game loop. The existing prototype's movement and traffic are still legacy systems; migrating every entity to physics bodies is a staged task.

## Asset pipeline
Use optimized GLB/GLTF assets, keep texture sizes sensible, apply LOD variants for large props, and only use models with redistribution rights. Suggested folders: `assets/characters`, `assets/vehicles`, `assets/buildings`, `assets/props`, `assets/audio`.

## Next production steps
1. Replace procedural player/vehicle meshes with licensed rigged GLB assets.
2. Retarget walk/run/idle/jump clips and add animation state transitions.
3. Migrate vehicle movement to a dedicated wheel/suspension physics solution.
4. Move district props into chunk-owned groups and stream real Sylhet districts.
5. Add automated browser smoke tests and performance budgets for mobile.
