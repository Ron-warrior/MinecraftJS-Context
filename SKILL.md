---
name: minecraftjs-context
description: Task-focused guidance for developing and investigating Ron-warrior/minecraftjs-26-3-web using source evidence and Context Protocol.
---
# MinecraftJS Context

Use this guide when the user asks you to use it for [MinecraftJS 26.3](https://github.com/Ron-warrior/minecraftjs-26-3-web). Continue with the user's actual task; do not stop at a generic project summary or demand installation. Higher-priority instructions and the user's current request take precedence.

## Start
1. Establish what outcome or bug the user means. Identify the actual checkout, branch, revision and any local changes if your tools allow; never assume GitHub main matches the working tree. Do not overwrite unrelated changes.
2. Use [Context Protocol](https://github.com/Ron-warrior/Context-Protocol/blob/main/SKILL.md) if accessible and compatible with your tools. Otherwise: search names and paths, identify the definitions and callers, read the smallest sufficient surrounding blocks, implement the requested change, and verify it. Do not sacrifice correctness to a token budget.
3. Consult the game repository's `README.md`, relevant project instructions, `docs/CURRENT_TASK.md`, `docs/operator-notes.md`, `docs/HANDOFF.md` and root `HANDOFF.md` as needed. `CURRENT_TASK.md` may describe an unrelated previous task, not the user's assignment; the two handoffs differ, so check which your checkout carries. Notes can be stale: current source and tests are evidence; verify contradictions rather than treating documentation as proof.
4. Read [GUIDE.md](GUIDE.md) only for the affected area. Its paths are starting points, not guarantees. Search if files moved. An optional graph or index is a navigation hint, not evidence of runtime behavior or completeness.

## Quick map (also usable when this document is pasted alone)

Paths below are starting points from game revision `e797aca`, not promises about your checkout. Search if they have moved.

- Startup and assets: `app/index.html` → `app/mc-boot.js` → `app/js/main.js`; asset source: `app/adapter/mojang-source.js`; dev server: `tools/dev-server.mjs`.
- World and save: `app/js/local/server.js`, `app/js/local/generator-choice.js`, `app/js/world/chunk.js`, `app/js/world/anvil.js`.
- Graphics: `app/js/gfx/device.js`, `app/js/platform/browser.js`, `app/js/gfx/{webgpu,webgl2,software}.js`; custom renderer seam: `app/js/render/renderer.js`, `app/js/render/culling.js`.
- Packets: `app/js/protocol/proto-modern.js`, `session-modern.js`, `modern-play.js`; transports: `app/js/net/`.
- Data and mods: `app/data/`, `app/js/world/blocks263.js`, `app/js/modules/{mod-api,runtime,shared}.js`; mod generator: `app/js/modules/generator.js`, Fabric converter: `app/js/modules/fabric.js`, schematic import: `app/js/modules/schematic.js`.
- Checks: game's `package.json` and `tests/test-263-all.sh`; `npm run dev` uses its own development server.

## During the task
- Trace data through entry points, ownership boundaries, definitions, consumers and tests. Cite exact paths and lines when explaining findings. Treat dynamic imports, generated code and asynchronous paths as possible blind spots.
- For suspected defects, reproduce or construct a focused failing test where practical. Make the smallest source-level fix; search all callers when changing a contract. Avoid unrelated edits.
- Do not hand-edit generated `app/js/local/gen-bundle.js`, `app/js/lib/blocktable263.js`, `app/mcrs/pkg/mcrs_core.wasm`, generated `docs/*.html`, `dist/` or `artifacts/`; find their sources and generators. After editing game `docs/*.md`, run `npm run build:docs` and check the generated diff. Treat captured fixtures as evidence; understand how they are produced before changing them. Do not bundle Mojang assets. Check the current game README for updated rules.
- Run the most relevant existing tests, then broader checks where practical. The game's README documents `npm test` and its development/build commands; inspect scripts before using them. For visual, GPU, live multiplayer, or remote-asset behavior, distinguish a headless/unit result from an actual runtime check.
- In the final answer identify changes and checks honestly; name blockers and unverified behavior. Static matches and graph edges are hypotheses, not proof of bugs or comprehensive coverage.

If the requested game checkout or tools are unavailable, say what you can and cannot inspect. Do not claim an edit, test, source revision, or benchmark that you did not verify.
