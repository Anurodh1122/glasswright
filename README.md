# Glasswright

Live glass for the web and for native shaders: refraction, frost, colour dispersion, rim light, tint and shadow.

- `engine/`: the web engine (WebGPU, vanilla JS, no build step) and an optional component layer. CSS fallback
  without WebGPU. Guide: [engine/usage.md](engine/usage.md). Option `measured` (1 clear, 2 regular) is the
  dark-view glass the native shaders have; on the web its blur is approximate.
- `shaders/`: the WGSL and HLSL used by [GlassStat](https://github.com/Anurodh1122/glassstat). The host program
  supplies the textures and the `Globals` buffer, so they are a reference and not a drop-in library.

## Run
```
python -m http.server
```
Open `http://localhost:8000/engine/components.html`. WebGPU needs `localhost` or `https`.

The demo pages load Tailwind from its CDN.

## Test
`sh engine/tests/run.sh` (Git Bash, headless Edge and Node; the recipe test needs WebGPU).

MIT licence.
