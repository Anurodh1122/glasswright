# Glasswright

Live glass for the web and for native shaders: refraction, frost, colour dispersion, rim light, tint and shadow.

| Folder | What it is |
|---|---|
| `web/` | The engine in JavaScript (WebGPU, no build step) and an optional component layer. CSS fallback without WebGPU. Guide: [web/usage.md](web/usage.md) |
| `wgsl/` | Glass and blur shaders in WGSL |
| `hlsl/` | The same shaders in HLSL (Direct3D 11) |
| `tests/` | Browser tests for `web/` |

The shaders are the ones [GlassStat](https://github.com/Anurodh1122/glassstat) uses. The host program supplies the
textures and the `Globals` buffer, so they are a reference and not a drop-in library. In `web/`, option `measured`
(1 clear, 2 regular) is their dark-view glass with an approximate blur.

## Use on the web
Include the scripts in your own page, as in [web/usage.md](web/usage.md). WebGPU needs `localhost` or `https`.

## Test
`sh tests/run.sh` (Git Bash, headless Edge and Node; the recipe test needs WebGPU).

MIT licence.
