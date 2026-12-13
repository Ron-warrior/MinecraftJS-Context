# MinecraftJS Context

A pasteable development guide for AI agents working on [MinecraftJS 26.3](https://github.com/Ron-warrior/minecraftjs-26-3-web). No installation, API key, graph build, or special tool is required.

**To use:** paste this repository's URL into the chat and say **“Use this for my MinecraftJS task.”** An agent with web access should read [SKILL.md](SKILL.md), then use the game repository and its own tools to do the task. If it cannot access the link, paste the contents of SKILL.md instead. A link provides guidance; it cannot guarantee that an agent follows it.

The skill builds on [Context Protocol](https://github.com/Ron-warrior/Context-Protocol), adding project-specific routes for graphics, worlds, protocol, registries, ownership and mods. The [field guide](GUIDE.md) is consulted only when needed; [worked examples](EXAMPLES.md) demonstrate how to trace a task. Optional graphs can help orient an agent, but they are not authoritative or required.

## Maintenance and publication

The guide was initially checked against game revision [`c9761cce87bfcf28f86aac1312e397b213adcd31`](https://github.com/Ron-warrior/minecraftjs-26-3-web/tree/c9761cce87bfcf28f86aac1312e397b213adcd31) and re-checked against [`e797acaa2371326a105a9eb3c4c031005f9ad7a2`](https://github.com/Ron-warrior/minecraftjs-26-3-web/tree/e797acaa2371326a105a9eb3c4c031005f9ad7a2); see [REVIEW.md](REVIEW.md) for evidence and limits. The game changes: agents must check their actual working tree. This is guidance, not a live index or an automated analysis of all game code.

The **Check guide against game** workflow verifies every game path the guide names and runs the focused game tests it cites, at the pinned revision on each push, or at any game revision from **Actions → Run workflow**. Locally: `node scripts/check-paths.mjs <game-checkout>`.

The **Publish guide** GitHub Actions workflow can be run manually. For Pages, select **GitHub Actions** as the source under repository Settings → Pages. The workflow publishes only this repository's guide, not the game or its assets.
