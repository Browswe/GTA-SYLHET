# SYLHET CITY LIFE — 3D asset folder
Place optimized, license-cleared GLB files at these exact paths:

- `assets/characters/player.glb` — rigged player, preferably Idle/Walk/Run/Jump/Sit clips.
- `assets/characters/citizen.glb` — low-poly but realistic citizen model.
- `assets/vehicles/car.glb` — player private car.
- `assets/vehicles/cng.glb` — Bangladesh CNG.
- `assets/vehicles/bus.glb` — city bus.
- `assets/vehicles/pickup.glb` — pickup.
- `assets/vehicles/traffic-car.glb` — traffic vehicle.

Use GLB/glTF 2.0. Keep textures compressed and modest (start with 512–1024 px), use sensible real-world scale, and record each asset's source and license before committing it. Do not add assets unless redistribution and web-game use are permitted.

The browser loader is in `src/world/AssetLoader.js`. Missing GLB files are reported in the in-game toast/console; there is deliberately no cartoon procedural fallback for the player/primary vehicle.
