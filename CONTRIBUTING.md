# Help improve the walk · 一起修订奥赛

A short report with a reproducible route or a dated reference is valuable. English and Chinese are both welcome.

- **Walking or display bugs** — say which room you came from, where you stood, which way you faced, what you pressed and what happened. Include the device and browser. Crop personal information out of screenshots.
- **Art and placement** — include a museum catalogue link or dated floor plan. Distinguish the museum’s collection from current display, and the gallery number from an exact wall. Leave uncertain positions unconfirmed.
- **Translations** — suggest a replacement with the original text and where it appears. Keep the original French title when the English title is uncertain. Please avoid supplying third-party media without source and reuse terms.

[Open an issue](https://github.com/judefluen-coder/orsay-slow-walk/issues/new/choose) · [Code and content terms](CONTENT.md)

## Small changes

The published app is in `site/`. Run the local server in the [README](README.md) and try both languages. The Chinese walk should not request the English bundle. The translation dictionaries are in `i18n/`. Edit the dictionaries instead of the fingerprinted bundle. The maintainer can regenerate the build for dictionary-only pull requests. Use `node check-static.mjs` to check an existing distribution.

Maintainers with the separate museum source tree can regenerate with the following commands. Import rewrites the distribution and manifest.

```sh
npm ci --ignore-scripts
node import-formal.mjs /path/to/museum-source
node check-static.mjs
```

The Pages workflow deploys only `site/`. Check search, walking to Poppies, viewing, closing, switching language and resuming the same room before release. Keep review tools and local test data out of the public build.

## 中文反馈

请写清楼层、厅号、来路、人物朝向、操作、预期和实际表现。手机问题请带上设备型号与浏览器。陈列修订欢迎附馆方链接及资料日期，区分馆藏、当前展厅和具体墙位。翻译建议请附原句、出现位置和建议译法。请先移除截图里的个人信息。
