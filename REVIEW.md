# Source review

This is a guide review, not an automated benchmark or an exhaustive audit. The game source reviewed is [`c9761cce87bfcf28f86aac1312e397b213adcd31`](https://github.com/Ron-warrior/minecraftjs-26-3-web/tree/c9761cce87bfcf28f86aac1312e397b213adcd31). A newer checkout can differ.

| Investigation | Evidence checked | Limit |
| --- | --- | --- |
| Ownership and generated files | The [game README](https://github.com/Ron-warrior/minecraftjs-26-3-web/blob/c9761cce87bfcf28f86aac1312e397b213adcd31/README.md) describes the vendored base; [build-docs.mjs](https://github.com/Ron-warrior/minecraftjs-26-3-web/blob/c9761cce87bfcf28f86aac1312e397b213adcd31/tools/build-docs.mjs) identifies Markdown as the source of generated docs HTML. | Does not classify every file or establish authorship. |
| Registries | The [data tree](https://github.com/Ron-warrior/minecraftjs-26-3-web/tree/c9761cce87bfcf28f86aac1312e397b213adcd31/app/data) contains modern and legacy tables. | No complete literal-to-registry linkage has been constructed. |
| Graphics | [device.js](https://github.com/Ron-warrior/minecraftjs-26-3-web/blob/c9761cce87bfcf28f86aac1312e397b213adcd31/app/js/gfx/device.js) documents a device interface. | No backend parity or visual behavior has been tested. |
| World sections | [chunk263.js](https://github.com/Ron-warrior/minecraftjs-26-3-web/blob/c9761cce87bfcf28f86aac1312e397b213adcd31/app/js/world/chunk263.js) defines minimum Y and indexes sections relative to it. | This is one representation, not proof that all conversions are correct. |
| Protocol | [proto-modern.js](https://github.com/Ron-warrior/minecraftjs-26-3-web/blob/c9761cce87bfcf28f86aac1312e397b213adcd31/app/js/protocol/proto-modern.js) defines packet IDs and decoding under `app/js/protocol/`, not the old documented `app/js/net/` location. | No exhaustive packet coverage or live server test. |
| Mod API | [mod-api.js](https://github.com/Ron-warrior/minecraftjs-26-3-web/blob/c9761cce87bfcf28f86aac1312e397b213adcd31/app/js/modules/mod-api.js) implements registration, events, permissions and persistence hooks. [modding-api.md](https://github.com/Ron-warrior/minecraftjs-26-3-web/blob/c9761cce87bfcf28f86aac1312e397b213adcd31/docs/modding-api.md) includes historical descriptions that require checking against source. | No complete dynamic caller inventory or end-to-end mod test. |

[test-263-all.sh](https://github.com/Ron-warrior/minecraftjs-26-3-web/blob/c9761cce87bfcf28f86aac1312e397b213adcd31/tests/test-263-all.sh) lists the documentation gate and relevant game checks. They were inspected, not executed as part of this review. The Publish guide workflow was not run; its GitHub Actions page showed zero runs at the time of review.


On 2026-12-13, a read-only GitHub tree check against the pinned revision found all 21 specifically named source, example and test paths checked in the field guide. Seven additional source-text checks confirmed the generated block table header, docs generator warning, relative section index, protocol 47 and 777 labels, CPU-only fallback test header, and `attachContentApi` export. These are existence and text checks, not execution or behavioral validation.


A later read of `tcp.js` and `session-modern.js` corrected the configuration example: the raw TCP route invokes `handleModernConfigPacket`, whereas `config-session-777.js` contains a separate session and self-test. This is a source-level route for the pinned revision, not a live handshake result. The review also identified a candidate renderer mismatch: `Renderer.removeChunk` iterates 16 sections while `Chunk263` defines 24. Whether that causes a user-visible problem depends on the calling path and requires a focused reproduction; it has not been tested.


## Executed checks

The [Check guide against game](https://github.com/Ron-warrior/MinecraftJS-Context/actions/runs/49179231757) workflow at guide commit `5b6695e` checked out the game at the pinned revision and passed: all 47 game paths named in `SKILL.md`, `GUIDE.md` and `EXAMPLES.md` exist, and these game checks passed on Node 22 — `test-chunk263.mjs`, `test-mod-api.mjs`, `test-mod-regression.mjs`, `test-webgpu-fallback.mjs` (CPU stand-ins), the chunk and config protocol self-tests from `npm test`, the separate `config-session-777` self-test, and the generated-docs sync check. These are Node checks; no browser, GPU or live server was involved. The full `npm test` suite was not run.
