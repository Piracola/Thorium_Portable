# Thorium 便携版

Thorium 的 Windows 便携版构建，基于 [ChromiumPortable](https://github.com/Piracola/ChromiumPortable) 构建核心。

- 安装包来源：上游 [gz83/thorium](https://github.com/gz83/thorium) 的 Release zip（x64 为 AVX2 构建）
- 目标：`thorium_stable`（x64，AVX2）、`thorium_arm64`（ARM64）
- 集成 Chrome++，用户数据保存在解压根目录的 `Data`、`Cache`
- 下载与说明：<https://piracola.github.io/ChromiumPortable/thorium/>

## 构建

```powershell
$env:GITHUB_TOKEN = (gh auth token)
$exe = ..\ChromiumPortable\target\release\portable-builder.exe
& $exe --config browser.json --workdir . build-targets thorium_stable,thorium_arm64
```

构建核心的使用方法见 [ChromiumPortable/docs/DEVELOPMENT.md](https://github.com/Piracola/ChromiumPortable/blob/main/docs/DEVELOPMENT.md)。
Thorium 版权归其维护者所有，本仓库只包含构建配置与脚本，遵循 MIT 许可证。
