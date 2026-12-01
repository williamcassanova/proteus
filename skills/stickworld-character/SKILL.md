---
name: stickworld-character
description: Create expressive flat cartoon characters in Stickworld Studio 3D scenes using the approved Canvas sprite renderer.
version: 1.0.0
---
# Character production skill
## Visual contract
Never substitute spherical 3D heads or cylindrical limbs. Draw a flat illustrated character on a transparent 512x768 Canvas, then use a Three.js CanvasTexture (sRGB) on a transparent Sprite. Sprite dimensions 1.65 x 2.475 world units, center Y 1.24, group origin at feet. The sprite faces the camera; true directional poses are a future extension.
## Exact approved geometry
Canvas coordinates, origin top left. Ink #302337, round joins and caps. Draw back to front:
1. Legs from (256 +/-45,550) through (256 +/-50,650) to (256 +/-55,720), 19px stroke. Feet ellipse radii 30,13 at y724.
2. Torso ellipse center (256,440), radii 105,145, outline 13px. Clothing configurable via color, default #876449.
3. Arms: quadratic Bezier from (256 +/-87,370), control (256 +/-155,445), end (256 +/-110,500). Stroke #62453d, 18px. Hands dark circles radius 13.
4. Head ellipse center (256,205), radii 137,133, outline 17px. Radial gradient from (210,180,r20) to (256,220,r160), colors #f8d0a1 to #dfa477.
5. Hair: path M124 181 Q256 -22 388 181 Z, outline 12px. Variants 0 brown #59402e, 1 dark #29262a, 2 auburn #855333.
6. Eyes at x211 and301, y214, radii 14,10. Brows horizontal 44px at y201, stroke 9px. Mouth variant 0 straight x239..273 y258; variant 1 smile arc radius22; variant 2 ellipse 12x9.
## Scene API
Example:
```json
{"id":"wirya","type":"character","position":[0.65,0,-0.4],"scale":[1.25,1.25,1.25],"color":"#805637","variant":0,"action":"work"}
```
Supported action values: work, talk, or omitted for idle. walk:true enables procedural gait for first 8 seconds. Work uses sin(t*3.5) to move left hand vertically by -100-90*sin(t*3.5) pixels and body by 4*sin(t*3.5). Talk begins after 10 seconds; arm offset -45*sin(t*4). Mouth opens with abs(sin(t*12)) during talk or work between 5 and 10 seconds. These are existing demo-specific timings, not general lip sync or IK.
Use tools/studio.py PROJECT apply --ops FILE to add or update characters and position keyframes. Keep stable IDs. Do not regenerate renderer for each scene.
## Direction and quality
Use different clothing, hair and expression variants. Place characters apart in camera projection, not just world coordinates. Use medium shots and closeups to make faces readable. Keep feet near ground and avoid intersections with furniture. For prop interaction, extend renderer with explicit hand targets and contact constraints before claiming accurate contact. For new stories replace hardcoded timing with per-character action tracks; do not claim that feature exists yet. Preserve deterministic renderAt(t), and inspect frames at beginning, action peak, transition and end. Check silhouettes, cropping, occlusion, motion continuity and actual audio alignment. Do not claim final quality based only on syntax checks.
## Source of truth
src/engine.js character branch and projects/workshop.json. This skill documents the approved implementation, not the earlier full director skill.
