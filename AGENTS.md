# Stickworld Studio agent contract
Use tools/studio.py PROJECT inspect, create, validate, apply --ops FILE.
Operations: add {object}, update {id,values}, remove {id}, keyframe {id,property,t,v}, settings {values}.
Use stable IDs. Read skills/cinematic-stickworld-director/SKILL.md before designing scenes.
Plan narration beats, distinct character poses, prop continuity, camera composition and layered environment. Never claim visual quality without inspecting rendered frames.
Current supported geometry: box, sphere, cylinder, cone, plane, light, character (2D sprite). No mesh editing, IK or MP4 exporter yet.

Character production: read skills/stickworld-character/SKILL.md before creating characters.

## Editor 0.8 API
Browser: window.studio.getScene(), loadScene(scene), seek(seconds), select(id), capture().
Objects may have name, parent (object ID), visible (boolean), activeRange ([start,end]).
Use group objects for hierarchy. Parent relationships must be acyclic.
Validate with python tools/validate.py projects/NAME.json.
Run regression tests: python -m unittest discover -s tests -v.
Orbit view is separate from animation camera. Capture in camera view for final framing.

## Lighting and material
Primitive objects support roughness and metalness (0..1).
Light types: light (directional), pointLight, spotLight, ambientLight; intensity is numeric.
Graph editor edits XYZ keyframe values and times.
Viewport transform mode supports axis-constrained move, rotate and scale by dragging.
