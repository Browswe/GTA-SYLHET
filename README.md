# SYLHET CITY LIFE

An early 3D browser game prototype set around central Sylhet, Bangladesh.

## Run
Open the repository with a local web server (VS Code Live Server is convenient), or deploy the repository root to Netlify. Internet is required for Three.js and the optional OpenStreetMap road data.

## Controls
- `W A S D` / Arrow keys: move and steer
- `Shift`: sprint on foot
- `Space`: jump
- Drag mouse: rotate third-person camera
- Mouse wheel: camera zoom
- `E`: enter/exit car, interact with mission or NPC
- `G`: increase wanted level

## Third-person upgrade
- Simple humanoid 3D player model with animated arms and legs.
- Follow camera behind the player or vehicle, with mouse orbit and zoom.
- Sprint and jump controls.
- Still a lightweight browser prototype: no production character rigging, motion-capture animations, detailed interiors, full Sylhet Division geography, or full GTA-scale story campaign yet.


## Character selection and separate profiles
- A profile must be selected or created before entering the game.
- Each profile stores one character identity (name, gender presentation, outfit) and its own career, money, wanted level and mission progress.
- To play as another character, create a separate profile. You cannot add a second character to an existing profile.
- Use **প্রোফাইল বদল** in-game to return to profile selection and switch or create another profile.
- Saves use browser localStorage on the same browser/device; they are not cloud-synced and may be lost if browser site data is cleared.
