# Thorium Portable

Windows portable build of Thorium, produced with the [ChromiumPortable](https://github.com/Piracola/ChromiumPortable) builder.

- Package source: upstream Release zips from [gz83/thorium](https://github.com/gz83/thorium) (the x64 build is AVX2)
- Targets: `thorium_stable` (x64, AVX2), `thorium_arm64` (ARM64)
- Chrome++ integrated; profile and cache live in `Data` and `Cache` next to the app
- Downloads and notes: <https://piracola.github.io/ChromiumPortable/thorium/>

## Build

```powershell
$env:GITHUB_TOKEN = (gh auth token)
$exe = ..\ChromiumPortable\target\release\portable-builder.exe
& $exe --config browser.json --workdir . build-targets thorium_stable,thorium_arm64
```

See [ChromiumPortable/docs/DEVELOPMENT.md](https://github.com/Piracola/ChromiumPortable/blob/main/docs/DEVELOPMENT.md) for the builder itself.
Thorium is copyright its maintainers. This repository only holds build configuration and scripts, MIT licensed.
