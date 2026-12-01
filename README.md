<div align="center">

<img src="assets/proteus-icon.png" width="160" alt="Proteus logo">

# PROTEUS

**AI-first 3D & 2.5D Animation Workspace**

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
![Engine](https://img.shields.io/badge/Engine-Three.js-black)
![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20Desktop-3DDC84)
![AI](https://img.shields.io/badge/AI-JSON%20Scene%20API-7357D8)
![Status](https://img.shields.io/badge/Status-Experimental-orange)

Create characters, direct cameras, animate scenes and build cinematic stories.

[Quick Start](#quick-start) · [Examples](#animation-examples) · [AI Workflow](#ai-workflow) · [Panduan Indonesia](PANDUAN.md)

</div>

## What is Proteus?

A lightweight browser-based animation workspace inspired by professional 3D editors, designed for human creators and AI agents. Scenes are portable JSON files. No cloud service is required for manual editing.

## Download Android APK

[**Proteus v0.2.0 Alpha 2 — Download APK**](https://github.com/williamcassanova/proteus/releases/download/v0.2.0-alpha.2/Proteus-v0.2.0-alpha2.apk)

Experimental debug build; native saving requires Android 10 or newer.

## Quick start

### Android / Termux

```bash
pkg install git python nodejs ffmpeg
git clone https://github.com/williamcassanova/proteus.git
cd proteus
python -m http.server 8790 --bind 127.0.0.1
```

Open **http://127.0.0.1:8790** in your browser. Use landscape mode.
For another device on your trusted Wi-Fi, bind to 0.0.0.0 and use the host LAN IP. Stop the server when finished.

### Windows / Linux / macOS

Install Python and Git, clone the repository, then run:

```bash
python -m http.server 8790 --bind 127.0.0.1
```

A WebGL2-capable browser is required.

## Animation examples

| Scene | Description |
| --- | --- |
| [Showcase](projects/showcase.json) | Eight-second 3D character walk, floating orb and moving camera |
| [Workshop](projects/workshop.json) | Animated workshop environment |
| [Demo](projects/demo.json) | Example scene |
| [Basic](projects/basic.json) | Minimal scene for learning |

Open the JSON file in Studio using Open, then press Play. These are editable scene examples, not pre-rendered video previews.

## Workspace

| Area | Features |
| --- | --- |
| Viewport | Orbit, pan, zoom, focus, axis transform |
| Outliner | Objects, groups, parent relationships |
| Inspector | Transform, color, texture, material, lighting |
| Animation | Timeline, keyframes, graph editor, procedural motion |
| Characters | Original 2.5D sprites and experimental 3D joint rigs |
| IK | Two-link hand and foot targets |
| Export | PNG, experimental browser video and local MP4 |

## AI workflow

Read [AGENTS.md](AGENTS.md) and the installed skill documents before generating scenes.

```bash
python ai/agent.py --list-skills
python ai/agent.py "Create a cinematic 8-second workshop animation" --model YOUR_MODEL --output workshop-ai.json
python tools/studio.py workshop-ai.json validate
```

Configure ROUTER_URL and ROUTER_API_KEY for your compatible API provider. Never commit credentials.
Use --skill SKILL_ID to select a specific installed skill; repeat for multiple skills.
The agent automatically selects up to four relevant skill documents when no explicit selection is supplied.

```javascript
studio.getScene()
studio.loadScene(scene)
studio.seek(2.5)
studio.capture()
```

## Export

Browser: choose Ekspor Video. MP4 depends on browser codec support; WebM is the fallback.
Keep the tab active. Browser recording is real-time.

Local rendering (experimental, requires Chromium with WebGL2):

```bash
python tools/render.py projects/showcase.json renders/showcase.mp4 --fps 24
```

## Development and verification

```bash
python -m unittest discover -s tests -v
python tools/validate.py projects/showcase.json
```

Current limitations: local headless WebGL initialization failed on the tested Android device. Browser video, IK and texture UI need runtime verification. HTML subtitles are not yet composited into exports. This is not a full Blender replacement.

See [PANDUAN.md](PANDUAN.md) for detailed instructions.

---

Built for creative experimentation and AI-assisted animation.

## Optional Lemo-Opuscar style library

Install beside this repository:
```bash
git clone --depth 1 https://github.com/lemomo-ai/lemo-opuscar.git ../lemo-opuscar-reference
python ai/agent.py --list-skills
```

Use a style ID such as `opuscar/art-deco` with `--skill`.
Set OPUSCAR_HOME if the library is installed elsewhere. Styles are reference documents, not native engine plugins; AI adapts them to supported scene features.
Lemo-Opuscar is by Lemomo / LemoLab. Its documentation is CC BY-NC 4.0; code and assets have separate terms. See the upstream LICENSE before reuse, especially commercial use. Upstream files are not redistributed here.

### Browser AI panel

Click **AI** in the header, enter an OpenAI-compatible HTTPS endpoint and API key,
test the connection, select a discovered model, and press Enter to generate a scene.
Keys remain in tab memory. The provider must support browser CORS.
The browser panel uses the built-in director skill; use the CLI for the full Opuscar catalog.

## Editor features at a glance

| Workspace | Available tools |
| --- | --- |
| Modeling | Primitive meshes, vertex/edge/face editing, extrusion, inset, subdivision, mirror, OBJ/STL and self-contained GLB/glTF import |
| Materials | Physical material presets, procedural surface textures, material nodes |
| Animation | Keyframes, interpolation, timeline editing, articulated characters, motion presets, pose editing, paths and attachments |
| World | Environment presets, terrain sculpting, vegetation, animated water, weather |
| Cinematic | Camera shots, particles, color grading, vignette, bloom approximation, storyboard |
| Audio & video | Audio clips, waveform, subtitle cues, basic lip sync, browser MP4/WebM export where supported |
| Projects | Local project library, templates, autosave, asset library and version snapshots |
| AI & extensions | OpenAI-compatible provider configuration, validated scene operations, declarative plugins |
| Android | Standalone offline editor; native video saving and launcher branding under device testing |

## Available assets

Proteus includes **92 built-in model presets across **11 categories**, plus 10 illustrated characters and 10 articulated 3D character presets. Built-in models are procedural primitive assemblies, not a photorealistic mesh collection.

| Category | Count | Models |
| --- | ---: | --- |
| Nature | 11 | Oak tree, Pine tree, Bush, Rock, Flower, Mushroom, Cactus, Log, Boulder, Reeds, Palm tree |
| Architecture | 12 | House, Brick wall, Concrete wall, Window, Door, Floor tile, Column, Stairs, Wood wall, Roof panel, Shop stall, Tower |
| Furniture | 17 | Table, Chair, Bed, Sofa, Cabinet, Bookshelf, Lamp, Desk, Stool, Coffee table, TV, Refrigerator, Kitchen counter, Rug, Plant pot, Nightstand, Mirror |
| Outdoor | 10 | Fence, Bench, Street lamp, Road, Trash bin, Planter, Traffic cone, Bridge, Signpost, Tent |
| Props | 10 | Book, Crate, Barrel, Cup, Laptop, Monitor, Clock, Vase, Basket, Suitcase |
| Transport | 4 | Car, Truck, Boat, Cart |
| Animals | 12 | Cat, Dog, Rabbit, Cow, Sheep, Pig, Horse, Chicken, Duck, Fish, Turtle, Butterfly |
| Food | 6 | Apple, Orange, Bread, Cake, Plate, Bottle |
| Electronics | 4 | Phone, Keyboard, Speaker, Camera |
| Vegetation | 3 | Hedge, Garden grass, Flower bed |
| Buildings | 3 | Apartment, Barn, Greenhouse |

**Surface textures:** grass, leaf, bark, stone, dirt, wood, brick, plaster, concrete, tile, fabric.

**Asset Hub:** browse public GitHub repositories and import compatible self-contained GLB/glTF files up to 10 MB. External assets retain their original licenses.

## License

Proteus original software is available under the [MIT License](LICENSE). Third-party components retain their own terms; see [Third-party notices](THIRD_PARTY_NOTICES.md).

## Bug Reports & Feedback

Report bugs or send feedback via [Telegram](https://t.me/williamcassanova). Include your Proteus version, device/browser, steps to reproduce, and screenshots if available. Never include API keys or passwords.

## v0.2.0 Alpha preview

Experimental mesh editing, modifiers, PBR materials, physics baking, bone poses, OBJ/STL import, local assets, material nodes, AI edit operations and declarative plugins. Browser integration and GPU performance are not yet certified. See plugins/README.md for the plugin format.


## Built-in Asset Library

Open the scene menu → Built-in Assets, search or browse a category, then tap a model to insert it at the scene origin. Models are editable primitive assemblies; individual parts appear in the scene hierarchy.

| Category | Included models |
|---|---|
| Nature | Oak tree, Pine tree, Bush, Rock, Flower, Mushroom, Cactus, Log, Boulder, Reeds, Palm tree |
| Architecture | House, Brick wall, Concrete wall, Window, Door, Floor tile, Column, Stairs, Wood wall, Roof panel, Shop stall, Tower |
| Furniture | Table, Chair, Bed, Sofa, Cabinet, Bookshelf, Lamp, Desk, Stool, Coffee table, TV, Refrigerator, Kitchen counter, Rug, Plant pot, Nightstand, Mirror |
| Outdoor | Fence, Bench, Street lamp, Road, Trash bin, Planter, Traffic cone, Bridge, Signpost, Tent |
| Props | Book, Crate, Barrel, Cup, Laptop, Monitor, Clock, Vase, Basket, Suitcase |
| Transport | Car, Truck, Boat, Cart |

Select a primitive or mesh and open Inspector → Material Studio to apply a procedural surface: grass, leaf, bark, stone, dirt, wood, brick, plaster, concrete, tile or fabric. Textures are generated locally with bump mapping; no external model downloads are required. Plaster and concrete use generic noise in this preview. Models are stylized, not photorealistic. Multi-part grouping and asset thumbnails are planned.

The separate Asset Library stores user-created single objects in IndexedDB.

The built-in catalog now contains 64 models across six categories. AI agents should read [AGENTS.md](AGENTS.md) for the full engine workflow and asset API.

Project Library: open menu → Buka proyek tersedia to load Forest Cinematic, Camping, Original Demo, Workshop, Showcase or Basic Scene. Save current work before switching.

## Character Library
Menu → Character Library inserts one of 10 animated 2.5D sprite character presets, including the original three campers. Import characters and instantiateCharacter(index,id,position) from src/characters.mjs. Presets use color, variant (0–2), hairColor, walk and standard scene transforms. Example: scene.objects.push(instantiateCharacter(0,'hero',[0,0,0])). Seven additional presets vary palette and existing expressions; they are not new rig geometries. Use unique IDs and existing character animation fields.

### 3D Character Library
10 additional articulated mesh presets: Casual Human, Explorer, Robot, Astronaut, Knight, Worker, Scientist, Ninja, Alien, Voxel Hero. Import characters3D and instantiate3D(index,id,position) from src/characters.mjs. Objects use rigCharacter, style, motion, color, hairColor, boneTracks and existing Pose Studio. Shared rigid-joint rig with style-specific geometry; no skinning. Total: 20 character presets.

## Expanded asset catalog
92 built-in model presets. Enumerate catalog dynamically; all assets use instantiateBuiltin(category,name,id,origin). Animals are static editable primitive assemblies, not animal rigs. Greenhouse is an opaque stylized placeholder.
- Nature: Oak tree, Pine tree, Bush, Rock, Flower, Mushroom, Cactus, Log, Boulder, Reeds, Palm tree
- Architecture: House, Brick wall, Concrete wall, Window, Door, Floor tile, Column, Stairs, Wood wall, Roof panel, Shop stall, Tower
- Furniture: Table, Chair, Bed, Sofa, Cabinet, Bookshelf, Lamp, Desk, Stool, Coffee table, TV, Refrigerator, Kitchen counter, Rug, Plant pot, Nightstand, Mirror
- Outdoor: Fence, Bench, Street lamp, Road, Trash bin, Planter, Traffic cone, Bridge, Signpost, Tent
- Props: Book, Crate, Barrel, Cup, Laptop, Monitor, Clock, Vase, Basket, Suitcase
- Transport: Car, Truck, Boat, Cart
- Animals: Cat, Dog, Rabbit, Cow, Sheep, Pig, Horse, Chicken, Duck, Fish, Turtle, Butterfly
- Food: Apple, Orange, Bread, Cake, Plate, Bottle
- Electronics: Phone, Keyboard, Speaker, Camera
- Vegetation: Hedge, Garden grass, Flower bed
- Buildings: Apartment, Barn, Greenhouse

## Animal animation V1
New Animals instances include animal metadata. Select any animal part in Inspector and choose idle, walk, run, eat, fly or swim. Matching instance parts update together. Fly targets butterfly, swim targets fish, gait targets quadrupeds and chicken. Motion is in-place procedural part animation, not skeletal rigging or navigation; animated parts override their own transform tracks. Use static animal assets for unsupported motions.

## Environment Builder V1
Menu → Environment Builder. Eight presets: Forest, City, Village, Interior, Mountains, Lake, Beach, Farm. Set seed, density (1–40), size (8–60), night palette. Adds objects to active scene after confirmation. AI: import buildEnvironment from src/environment-builder.mjs; call buildEnvironment({preset:"Forest",seed:42,density:12,size:20,id:"unique"}); append result.objects and optionally apply background/render. Static water and primitive terrain; no weather, dynamic day/night, collision-aware placement or automatic lighting integration yet.

## Weather & Atmosphere V1
Menu → Weather & Atmosphere. Scene weather: {mode:"rain",strength:0.5,hour:12,wind:1,cycle:false,period:60}. Modes clear/rain/snow/fog/storm. Timeline-driven particles (max 600), ambient daylight, background darkening, fog and storm brightness pulse. Wind affects particles only; no cloud or water animation, physical rain or dynamic sun direction. src/weather.mjs is deterministic; src/weather-view.js owns GPU resources.

## VFX Studio V1
Menu → VFX Studio. Seven point-particle presets: fire, smoke, dust, splash, magic, neon, sparkles. Add or select an emitter to edit color, count (1–300), speed (.1–5). Scene object type group with vfx:{kind:"fire",color:"#ff923c",count:100,speed:1}; standard transforms and activeRange apply. Deterministic timeline particles; no volumetric smoke, fluid simulation, motion trails or real light emission.

## Cinematic Camera V1
Menu → Cinematic Camera. Scene cinematic:{enabled:true,mode:"orbit",amount:1,duration:10,fov:45,follow:"object-id",shots:[]}. Modes static/orbit/dolly/dollyZoom/tracking/shake/pan. Add shot at playhead captures current camera position/target; latest shot at or before time wins. Cinematic mode overrides camera transform tracks; disable to restore normal keyframes. Hard cuts only; no DOF, motion blur, crossfade or separate camera objects yet.

## Post Processing V1
Menu → Post Processing. Four presets cinematic/anime/vintage/realistic. Scene postFX:{enabled:true,contrast:1.15,saturation:.85,vignette:.35,grain:.025,bloom:.15,aberration:.001}. Single fullscreen shader pass with render target; canvas output includes effects. Bloom is a four-tap highlight approximation, not HDR multi-pass bloom. No DOF or motion blur. GPU/browser shader compilation must be verified.

## Audio Studio V1
Import browser-decodable audio (MP3/WAV etc), up to 12 clips, 50 MB each. Waveform, start time, volume, fade in/out, timeline preview and browser export mix. Audio clips are session-only blob URLs, not saved to scene JSON. No automatic transcription, subtitle alignment or lip sync yet. Browser playback/export needs device verification.

## Subtitle Studio V1
Import SRT/VTT/JSON, edit cue timestamps in JSON, choose sentence or word display, color and size. Scene subtitleCues:[{start:0,end:1,text:"Hello"}], subtitleConfig:{mode:"word",color:"#ffffff",size:36}. Word mode divides each cue evenly unless individual word cues are supplied. DOM preview only; no burned-in export, automatic transcription or lip sync yet.

## Audio Reactive Lip Sync V1
Import audio in Audio Studio, select a 2.5D character, choose Lip sync audio in Inspector. RMS envelope sampled at 30 Hz drives mouth opening with interpolation; silence closes mouth. Session-only audio references. This is amplitude-based, not phoneme/viseme recognition; 3D rigs not supported yet.

## Project Management V1
My Projects saves scene JSON, imported audio blobs, thumbnail and up to three prior manual saves in IndexedDB. Open, duplicate, save as new, restore previous and delete. Browser-origin storage only; clearing site data removes projects. Existing scene autosave is separate. No portable package or automatic audio backup yet.

## Performance V1
Shared procedural surface textures per scene; disposed once on reload. Performance dialog displays measured editor FPS, renderer draw calls, triangles, geometry/texture counts. Low/medium/high/ultra preview scales .5/.75/1/1; low disables shadows. Optional adaptive preview resolution while playing, full resolution browser export. Ultra currently equals high. No actual RAM measurement, mesh instancing, object pooling or LOD yet.

## Procedural World V1
World Builder generates editable terrain mesh from seed, size, resolution, elevation, five biome palettes, optional flat water and primitive vegetation. Maximum 64 grid cells per axis and 40 vegetation attempts. Appends to scene. No river simulation, terrain brush, water animation or biome-specific vegetation geometry yet.

## Terrain Sculpt V1
Select an editable terrain mesh, enable Orbit view and Terrain Sculpt brush. Tap mesh surface to select nearest vertex and apply raise/lower/smooth/flatten with local-space radius and strength. Disable modifiers before sculpting. Discrete taps only; no continuous stroke or terrain painting.

## Vegetation Studio V1
Select unrotated terrain mesh, open Vegetation Studio, choose tropical/pine/desert/oak, seed and count (up to 60 attempts). Seeded scatter samples terrain vertices, skips world Y below -.3, creates editable trunk and three canopy primitives per plant. No collision avoidance, branches, grass, wind or brush painting yet.

## Water Studio V1
Water Studio adds or edits animated horizontal water planes with tropical/ocean/river/lake presets, size, color, opacity, amplitude, speed and direction. Scene object type plane with water:{color:"#35b8bc",amplitude:.12,speed:1,direction:0,opacity:.75}. CPU vertex waves on 32x32 grid with physical material; no fluid simulation, foam, reflections or refraction shader.

## Character Creator V1
Create or edit 2.5D/3D characters: name, uniform scale, clothing/hair/skin color, 3D pants color, nine 3D styles, idle/walk/talk motion, basic 3D mouth expression on human/hat/glasses/alien. Save custom objects through existing Asset Library. No separate clothing meshes, face rig or custom hair geometry. Some settings are 3D-only.

## Motion Library V1
Select a rigCharacter and open Motion Library. 17 procedural pose/motion presets, speed .1–3. Motion offsets are added to pose tracks before IK. Jump/sit/sleep are joint poses only; no root displacement, contact physics, prop attachment, animation blending or automatic navigation.

## Interaction Studio V1
Select a prop and attach to a rigCharacter bone (head, spine, forearmL/R, hips) with local offset and start/end time. World transform follows animated bone; outside interval returns to original transform on first detached frame. No automatic grasp, navigation, gaze, contact physics or multi-part prop grouping.

## Behavior Studio V1
3D character motionPath:[{t:0,v:[0,0,0]},{t:4,v:[4,0,0]}] interpolates world position and yaw, auto walk/idle. behaviors:[{start:0,end:2,motion:"wave",speed:1}] overrides motion during interval. JSON editor and add waypoint at playhead. No obstacle avoidance, gaze, smooth turning or animation blending.

## Storyboard V1
Capture scene snapshots, name and reorder shots, edit planned duration, reopen/update/delete shots, export/import versioned storyboard JSON. Session-only board unless exported. Audio blobs are not included. sequenceDuration and sceneAt provide timeline mapping; continuous multi-scene playback, transitions and combined video export are not implemented yet.

## Film Director V2
Storyboard Preview entire film plays scene snapshots sequentially using master elapsed time and hard cuts. Planned duration controls shot length; longer shots hold last frame. Stop film preview restores original scene. Preview is silent; no transitions beyond cut, master audio or combined export yet.

## Android Alpha (development)

Proteus is preparing a standalone Capacitor Android app. The editor and public example scenes are bundled locally. Asset Hub supports public GitHub repositories and self-contained GLB/glTF imports up to 10 MB. Network access is needed for remote assets and AI providers.

Build using the manually triggered **Android APK** GitHub Actions workflow, or run `npm install`, `npm run build:android:web`, `npx cap add android`, `npx cap sync android` and Gradle `assembleDebug` with Android SDK and JDK 21 installed. Debug APK compatibility, native storage and export remain under development.

Recent editor changes include mobile workspaces, grouped assets, transform gizmos, timeline editing, project dashboard, repository browsing, sticky dialog close controls, and subtitle burn-in during browser video export.
