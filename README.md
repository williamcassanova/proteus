# Stickworld Engine alpha
AI interface: edit projects/demo.json or create compatible JSON. Objects: box, sphere, cylinder, light. Tracks: id, property, keys [{t,v:[x,y,z]}]. Camera ID $camera. Validate: python tools/validate.py projects/demo.json. Preview: python -m http.server 8790 --bind 0.0.0.0. Browser editor accepts JSON and exports PNG. window.renderAt(seconds) evaluates timeline. This is a foundation, not a complete animation studio. Rigging, textures, audio alignment, MP4 export and cinematic asset library are pending.

## AI CLI
Set ROUTER_URL and ROUTER_API_KEY in your shell if needed.
Run python ai/agent.py "Create a forest scene" --model YOUR_MODEL.
The generated JSON is validated and saved under projects/. Open it in Studio.
The bundled director skill is a reconstructed starter, not the original.
