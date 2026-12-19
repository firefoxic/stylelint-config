<!-- markdownlint-disable MD024 -->
# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com), and this project adheres to [Semantic Versioning](https://semver.org).

## [Unreleased]

## [11.0.0] — 2026–12–19

### Changed

- The rules of `@stylistic/stylelint-plugin` in every namespace, including the SCSS and Less `overrides`, now report warnings instead of errors, as do Stylelint’s five `*-empty-line-before` rules. The `stylistic` config builds its preset with `configs.recommended.customize({ severity: "warning" })` and sets `maxWarnings: 0`, so any of them still fails the run, while every other rule keeps the default `error` severity (`at-charset-rule-no-invalid` included).

## [10.0.2] — 2026–12–04

### Fixed

- The `stylistic` config now hands `@stylistic/stylelint-plugin` to `stylelint` as an object, and the combined config merges the `plugins` and `overrides` of the `syntactic` and `stylistic` configs instead of overwriting them. Previously the plugin was named by string inside the `recommended` preset, which `stylelint` could not resolve from a consumer’s project under an isolated `pnpm` layout.

## [10.0.1] — 2026–12–04

### Fixed

- The `@firefoxic/stylelint-gamut` and `@stylistic/stylelint-plugin` plugins are now passed to `stylelint` as objects instead of package names.

## [10.0.0] — 2026–11–03

### Changed

- The config now requires `stylelint` version `18.0.0` or higher.
- Imports must now use `url(...)` notation.
- The maximum nesting depth and number of compound selectors have both been increased from 2 to 3.

### Added

- The package now exports separate `syntactic` and `stylistic` configs in addition to the combined config. The stylistic config includes Stylelint's five `*-empty-line-before` rules.
- The package now ships a type declaration for its exported config, so TypeScript consumers importing it receive its inferred type instead of `any`.
- Additional core rules now flag deprecated or invalid CSS, including at-rules, descriptors, media features, nesting, properties, selectors, syntax strings, and values.
- Naming conventions are now enforced: BEM notation for class selectors; kebab-case for custom properties and custom media queries; and `--kebab-case` for container, keyframe, and layer names.
- Formatting and consistency rules now cover comment and declaration spacing, redundant longhand and shorthand values, numeric alpha and lightness, angle-based hues, numeric font weights, and scheme-relative URLs. Units are also disallowed for `line-height`.

## [9.0.0] — 2026–07–02

### Changed

- The config now requires `stylelint` version `17.14.0` or higher.

## [8.0.1] — 2026–06–04

### Fixed

- The unnecessary dependency has been removed from the config.

## [8.0.0] — 2026–05–12

### Changed

- The config now requires `node.js` version `22.22.0` or higher.
- The config now requires `stylelint` version `17.11.0` or higher.
- The `stylelint-plugin-logical-css` plugin has been removed. Its rules have been replaced with native ones:

	- `require-logical-properties` → `property-layout-mappings`,
	- `require-logical-keywords` → `value-keyword-layout-mappings`,
	- `require-logical-units` → `unit-layout-mappings`.

	The new rules have the `flow-relative` option set, which corresponds to the plugin’s previous configuration. That is, the config still requires logical properties, keywords, and units. Additionally, properties specified as values of other properties, such as `transition`, are now also processed.
- The `selector-no-invalid` rule has been added.

### Added

- The configuration property `languageOptions.directionality` with the fields `block: “top-to-bottom”` and `inline: “left-to-right”` has been added to ensure that auto-fix works correctly for the new rules `property-layout-mappings`, `value-keyword-layout-mappings`, and `unit-layout-mappings`.

## [7.0.0] — 2026–04–22

### Changed

- The `relative-selector-nesting-notation` rule has been added with the `implicit` option. This means that optional nesting selectors (`&`) must be omitted.
- The `selector-no-deprecated` rule has been added. This rule flags selectors that were removed or deprecated after being in the CSS specifications, including Editor Drafts, and were either:
	- shipped in a release browser version;
	- shipped in a pre-release browser version;
	- shipped but behind feature flags;
	- polyfilled with some adoption before any browser shipped;
	- given an MDN page.

## [6.0.2] — 2026–03–19

### Fixed

- The dependencies have now been updated to versions that include security fixes.

## [6.0.1] — 2026–02–24

### Fixed

- Peer dependencies are no longer broken.

## [6.0.0] — 2026–01–30

### Changed

- The config now requires:
	- `stylelint` version `17.1.0` or higher,
	- `node.js` version `20.19.0` or higher.
- Hex colors are no longer allowed.
- Color function names with alpha are no longer allowed.

### Added

- Empty blocks with comments inside them are no longer considered problems.

### Fixed

- The `display` property now not only disallows legacy and short notation, but also automatically fixes it to the full modern notation.

## [5.0.0] — 2024–10–30

### Changed

- The minimum required `stylelint` version has been increased to `16.10.0`.
- The minimum required `node.js` version has been increased to `20.12.0`, except for version `21`.

## [4.0.0] — 2024–08–14

### Changed

- The minimum required version of `stylelint` has been increased to `16.8.1`.

### Added

- Restrictions on the maximum precision of numbers have been removed.

### Fixed

- False positives of `declaration-property-value-no-unknown` rule for `oklch()`.

## [3.0.0] — 2024–06–07

### Changed

- The legacy single-value syntax for the `display` property is now disallowed.
- Physical properties, values and units are now disallowed. Use logical ones instead.
- Out of gamut colors should now be wrapped in the proper media query.

## [2.0.0] — 2024–05–17

### Changed

- The custom media queries should now be defined within the same source.
- The grid area names in the `grid-template-areas` property values should now be aligned.

### Fixed

- Zero length value no longer requires no units in all cases.

## [1.0.0] — 2024–05–07

### Added

- Base config for `stylelint`.

[Unreleased]: https://github.com/firefoxic/stylelint-config/compare/v11.0.0...HEAD
[11.0.0]: https://github.com/firefoxic/stylelint-config/compare/v10.0.2...v11.0.0
[10.0.2]: https://github.com/firefoxic/stylelint-config/compare/v10.0.1...v10.0.2
[10.0.1]: https://github.com/firefoxic/stylelint-config/compare/v10.0.0...v10.0.1
[10.0.0]: https://github.com/firefoxic/stylelint-config/compare/v9.0.0...v10.0.0
[9.0.0]: https://github.com/firefoxic/stylelint-config/compare/v8.0.1...v9.0.0
[8.0.1]: https://github.com/firefoxic/stylelint-config/compare/v8.0.0...v8.0.1
[8.0.0]: https://github.com/firefoxic/stylelint-config/compare/v7.0.0...v8.0.0
[7.0.0]: https://github.com/firefoxic/stylelint-config/compare/v6.0.2...v7.0.0
[6.0.2]: https://github.com/firefoxic/stylelint-config/compare/v6.0.1...v6.0.2
[6.0.1]: https://github.com/firefoxic/stylelint-config/compare/v6.0.0...v6.0.1
[6.0.0]: https://github.com/firefoxic/stylelint-config/compare/v5.0.0...v6.0.0
[5.0.0]: https://github.com/firefoxic/stylelint-config/compare/v4.0.0...v5.0.0
[4.0.0]: https://github.com/firefoxic/stylelint-config/compare/v3.0.0...v4.0.0
[3.0.0]: https://github.com/firefoxic/stylelint-config/compare/v2.0.0...v3.0.0
[2.0.0]: https://github.com/firefoxic/stylelint-config/compare/v1.0.0...v2.0.0
[1.0.0]: https://github.com/firefoxic/stylelint-config/releases/tag/v1.0.0
