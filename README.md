# SYLHET CITY LIFE

An early 3D browser game prototype set around central Sylhet, Bangladesh.

## Run
Open the repository with a local web server (VS Code Live Server is convenient), or deploy the repository root to Netlify. Internet is required for Three.js and the optional OpenStreetMap road data.

## Controls
- W/A/S/D or arrow keys: move / steer
- E: enter or exit car; interact with a mission or NPC
- G: commit a crime and increase Wanted level (demo mechanic)
- Mobile: on-screen direction and action controls
- Career selector: Citizen, Police, Doctor, Politician, Gangster

## Prototype systems
- Attempts to load central Sylhet road geometry from OpenStreetMap Overpass (bounded area around Zindabazar); if unavailable, a demo road remains.
- Named points include Zindabazar, Amberkhana, Hazrat Shahjalal Dargah, Upashahar, Tilagor and Sylhet Railway Station.
- Basic moving traffic cars and pedestrians.
- Wanted meter and simple police pursuit / fine loop.
- Career selector with basic interaction rewards.
- Three repeatable location missions with cash rewards.
- Enter/exit and drive a player car.

## Accuracy and limitations
This is not a complete or survey-accurate Sylhet city recreation. OSM road loading depends on Overpass availability and browser network access; buildings, landmarks, NPCs, traffic and police are simplified placeholder 3D objects. The prototype does not yet have full district coverage, real building footprints/interiors, advanced traffic rules, authentic vehicle physics, complete career storylines, robust collision, or persistent save data. OSM data is © OpenStreetMap contributors (ODbL).
