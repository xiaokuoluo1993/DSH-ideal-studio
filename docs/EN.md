# DSH-ideal studio

**Current version: v1.27.0** · [中文说明](../README.md)

DSH-ideal studio is the interface layer for a local-first ideal designer's workbench on DeepSeek Harness. It keeps the native conversation, tools and workspace, and redesigns the shell with frosted glass, bright hairline edges and soft contact shadows. The goal is a quieter, more tactile place to think and design — not another chat wrapper and not a cloud design suite. It is a theme plugin: it adds no drawing, image-generation or collaborative creation tools.

## Why it feels different from the stock interface

The stock DSH interface is a strong, direct efficiency tool: conversation-first, restrained, dense and clear. DSH-ideal studio keeps that interaction model and focuses on what it leaves room for:

- **Depth without hard borders.** Translucent, blurred glass and contact shadows replace heavy dividers. Capsules and large nested radii make controls feel like objects on a desk.
- **A single quiet accent.** Cool neutrals carry almost the whole UI; a small blue → purple → pink → orange iridescence marks focus and running work. Eleven optional accents flow through the composer, dock and plugin market from one source.
- **Progressive disclosure.** The context ring shows only a percentage at rest. Hover or pin it for tokens, cache, CPU/GPU, network speed and estimated spend. Information arrives when wanted instead of occupying attention all day.
- **Feedback with warmth.** Subtle aurora gradients signal active work and six synthesized nature-inspired sound sets provide optional start, approval, completion, failure and low-balance cues without shipping media files or calling a server.
- **Local ownership.** Preferences, estimates, version snapshots and sounds are computed locally. No account is taken over, no theme server is started, and no telemetry SDK or remote script is added. Cost is an estimate from public DeepSeek rates, not a bill.
- **One continuous status dock (v1.27.0).** When `dsh-plugin-save-token` is installed, the context/account dock and token-saver strip share one Liquid Glass capsule. Saved tokens become the accented headline on the right, with compression and request counts as quieter secondary details. Without token-saver, the original standalone dock remains.

**Trade-offs.** If you prefer the lightest native-looking controls, the stock theme already does that well. Backdrop blur uses compositor/GPU work and may not suit absolute low-power or maximum-contrast needs. Reduced-motion support and mute are provided. The plugin is currently tested on the Windows desktop build; global quick summon, network-speed readings and hotkey recording are Windows-only. Other platforms are not yet verified.

## Local-first extras

An adaptive glass context dock, eleven calibrated accent palettes, six Web Audio sound sets, subtle running-goal gradients, a Windows global quick-input helper, local token/system/cost estimates, and six local version slots with one-click rollback. The live product name and market metadata are **DSH-ideal studio**; `dsh-theme-liquid-glass` remains only as the legacy package/profile identifier for compatibility.

## Current deployment and scope

As checked on 2026-12-17, the local running theme is v1.27.0 on Windows desktop DSH 0.3.0-rc.3, enabled as a bundle through the `desktop` profile and linked to the working source directory. The public GitHub main branch and tag are also v1.27.0. The local release check passes 133 static assertions.

This repository is only the interface layer. The local companion `dsh-model-quickbar` v3.3.2 — local SDXL and MiniMax H3 image/video creation, writing, evaluation/training, design-app handoff, Director Mode and cloud-collaboration preferences — is a separate plugin and is not included in this theme's source archive or release. Its controls appear in local screenshots because both plugins are installed. Cloud tiers are stored preferences only; no Liblib Open Platform API credentials or automated cloud calls are included.

## Quality and license

Version v1.27.0 merges the context/account dock with token-saver's saved-token strip into one continuous glass capsule when token-saver is installed. Version v1.26.0 adds **Hermès Orange** to the accent palette: a warm leather-orange `#F37021` with champagne `#FFC15A` and warm coral `#FF8E72` support tones, grouped under Brand · Fashion · Tech. It is an eleventh selectable accent; the default Aqua Splash and existing preferences are unchanged. Version v1.25.0 adds a **task-failure cue** to the sound settings: each of the six sound sets has its own descending failure tone, enabled by default, toggleable and previewable. Only a DSH turn ending with an `error` reason plays it; stopped, interrupted or otherwise non-error turns are not mislabeled as a failure or a completion. Version v1.24.0 fixed the usage-detail popover being covered by the local creation toolbar: the dock elevates its stacking context only while a detail card or panel is open, hovered or keyboard-focused. See [SYNC.md](SYNC.md) for the maintainer release workflow and [CHANGELOG.md](../CHANGELOG.md) for history. Open source under the [MIT License](../LICENSE). DSH-ideal studio is a community theme, not an official DeepSeek endorsement.
