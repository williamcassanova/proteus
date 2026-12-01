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

## Deploy to Vercel

1. Import this GitHub repository in Vercel.
2. Select **Other** as framework preset.
3. Keep the repository root as Root Directory.
4. The included vercel.json runs the static build and publishes dist.
5. Deploy. No environment variables are required for manual editing.

Use the AI panel to configure your own provider. Browser CORS and HTTPS requirements apply.
Local Python/Chromium rendering is not available on the static website.

## Demo website deployment
Import this repository in Vercel with the Other framework preset and repository root as Root Directory. The included vercel.json publishes only website/. No build or environment variables are required. The website is a landing page and illustrative motion preview; install the actual editor locally using Quick Start.

## License

Proteus original software is available under the [MIT License](LICENSE). Third-party components retain their own terms; see [Third-party notices](THIRD_PARTY_NOTICES.md).
