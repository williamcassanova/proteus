# Proteus agent contract — v0.2 alpha
Read this file before editing scenes or engine code. Prefer existing tools and assets; do not recreate the renderer. Preserve user projects and narration. Never publish private projects, audio, backups or API keys.
## Workflow
1. Inspect scene with tools/studio.py PROJECT inspect; read relevant module and tests.
2. Plan narration beats, camera composition, character actions and prop continuity. Read skills/cinematic-stickworld-director/SKILL.md and skills/stickworld-character/SKILL.md for character scenes.
3. Use stable unique IDs, finite XYZ arrays, acyclic parent relationships, sorted keyframes in seconds. Preserve existing tracks unless requested.
4. Validate with python tools/validate.py PROJECT. Run Python and JS regression suites. Inspect browser frames before claiming visual quality. Do not render on the Termux host unless requested.
## Scene and editor
Browser API: window.studio.getScene(), loadScene(scene), seek(seconds), select(id), capture(). CLI: tools/studio.py PROJECT inspect, create, validate, apply --ops FILE; operations add {object}, update {id,values}, remove {id}, keyframe {id,property,t,v}, settings {values}. CLI operations differ from browser agent operations.
Geometry: box, sphere, cylinder, cone, plane, mesh, group, character (sprite), rigCharacter. Lights: light, pointLight, spotLight, ambientLight. Object fields name, parent, visible, activeRange, position, rotation (radians), scale, color. Inspect tools/schema.py and engine.js for current support.
## Built-in assets
Import catalog and instantiateBuiltin from src/builtin-assets.mjs. Example:
    import {instantiateBuiltin} from './src/builtin-assets.mjs';
    scene.objects.push(...instantiateBuiltin('Furniture','Chair','chair_01',[2,0,-3]));
Categories Nature, Architecture, Furniture, Outdoor, Props, Transport. Enumerate Object.entries(catalog) rather than guessing names. Each instance is a set of editable primitives with unique suffixed IDs, translated by origin. No automatic grouping; use parent/group only after checking transforms. UI: menu > Built-in Assets > search > insert.
## Textures and materials
surface: {kind:'wood',repeat:[2,2]}. Available grass, leaf, bark, stone, dirt, wood, brick, plaster, concrete, tile, fabric. src/environment-textures.js generates 128px canvas maps and engine applies bump mapping. Plaster/concrete generic noise. Avoid excessive objects/textures on mobile. Custom texture uses texture:{src:'data:image/png;base64,...',repeat:[1,1]}. Material presets in src/materials.mjs: plastic, steel, gold, wood, glass, neon, ceramic. PBR fields roughness, metalness, opacity, transmission, ior, thickness, clearcoat, emissive, emissiveIntensity. Material Studio UI.
## Modeling
src/mesh-model.mjs: cube(), extrude(mesh,faceIndex,distance,inset), moveVertex(mesh,index,axis,value), edges(mesh), translateEdge(mesh,index,axis,delta), subdivide(mesh), smoothSubdivision(mesh), mirror(mesh,axis), evaluateModifiers(mesh,mods), transformComponents(mesh,mode,indices,axis,delta,snap). Mesh vertices are XYZ arrays, faces index arrays. Inspect tests for exact signatures. Mirror does not weld. Picking base components requires disabling/applying modifiers. src/interchange.mjs parses OBJ/STL and exports OBJ; no UV/MTL support.
## Animation and rig
Tracks {id,property,interpolation,keys:[{t,v}]}; properties position, rotation, scale, target. src/animation.mjs sampleTrack and retime; interpolation linear, step, smooth, easeIn, easeOut, easeInOut. Animation Studio edits tracks. Orbit camera is separate from animation camera; capture in camera view. src/pose.mjs boneNames, posePresets, poseAt, setBoneKey; src/rig.js articulated rig, src/ik.js two-link IK. Use Pose Studio and inspect rig tests. No arbitrary skinning or weight painting.
## Physics and rendering
src/physics.mjs bakePhysics generates position tracks for axis-aligned boxes; fixed step, floor, gravity and equal-mass collision approximation. No cloth or angular dynamics. src/render-settings.mjs quality, fog and procedural environment; inspect module for exact keys. Browser export MediaRecorder MP4 where supported, WebM fallback; tools/render.py and tools/capture.mjs deterministic frame pipeline, requires compatible Chromium/WebGL and ffmpeg. No guaranteed MP4 support on all browsers.
## Material nodes
src/nodes.mjs evaluateGraph/defaultGraph. Graph {output:'out',nodes:[{id:'c',type:'color',value:'#ffffff'},{id:'out',type:'material',inputs:{color:'c'}}]}. Set object.materialGraph. Node types number,color,add,multiply,clamp,material. Inputs reference IDs; no cycles; 128 node limit. UI card/dropdown sockets, not visual wire dragging.
## Local assets
src/assets.mjs makeAsset, instantiate, searchAssets, assetOp; IndexedDB stores single objects. Separate from built-in catalog. No thumbnails or multi-object prefab persistence yet.
## AI and plugins
src/ai-panel.js OpenAI-compatible API, generate or edit mode; key session only. src/agent-ops.mjs applyOperations(scene,ops) returns cloned scene. Allowed add {id,type,values}, set {id,values}, preset {id,name}, key {id,property,t,value}; inspect whitelist. No arbitrary execution. Confirm changes, never expose credentials. ai/agent.py CLI and ai/skill_registry.py external style registry; optional OPUSCAR_HOME. Do not redistribute external styles without license review.
Plugin SDK: plugins/README.md and plugins/example.json; apiVersion:1,id,name,tools:[{name,operations}]. src/plugins.mjs validates and runs declarative operations. Session-only, no executable JS, filesystem or network access.
## QA and release
Run: python -m unittest discover -s tests -v
Run: for f in tests/*.test.mjs; do node "$f" || exit 1; done
Validate public scenes and JS syntax. Check Safari/Android UI, viewport, animation, asset insert, export, undo and memory before release. Unit tests do not prove browser integration. Report bugs: https://t.me/williamcassanova (never include credentials).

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

## Android and repository assets

Use android-build/package_web.py to create the allowlisted offline web bundle. Never include private narration, IQ projects, backups, credentials or promo files in public builds. Android CI is .github/workflows/android.yml; do not claim APK compatibility before device testing. Asset Hub accepts public GitHub owner/repo URLs and imports self-contained GLB/glTF up to 10 MB. Check individual asset licenses before redistribution. Keep asset parent groups intact when transforming models. Subtitle export composites scene.subtitleCues onto the recording canvas; verify timing and output on target devices.
