# MinecraftJS investigation field guide

These are routes into the game repository, not an inventory or verified audit. Based on main at `c9761cce87bfcf28f86aac1312e397b213adcd31`; paths and behavior can change. Search the actual checkout, including relevant tests, before relying on any claim. Follow `SKILL.md` first.

## Ownership and generated code

Start with the game README, `app/LICENSE-MinecraftJS`, and `docs/operator-notes.md`. The README describes a vendored MinecraftJS 1.8.9 base, modern additions, and generated outputs. Inspect history, headers, imports and generators for the specific file. A directory-level guess is not sufficient to classify a mixed or modified file: mark ownership or provenance unknown when evidence is lacking. Trace edges across the boundary and record their locations; licensing and authorship are not the same as the current maintainer's responsibility.

## Registry and game data

Start with `app/data/` (including `mc263-states.json`) and the relevant game's search results for blocks, items, recipes or biomes. Follow each loader to its consumers. Distinguish numerical IDs, state IDs, namespaced names and legacy mappings. A matching string might be a comment, test or unrelated name, while computed names may not be literals; confirm uses in context. Check source-to-runtime mapping and appropriate data tests before changing IDs. Report unresolved or dynamically generated references rather than asserting missing coverage.

## Graphics contracts

Start with `app/js/gfx/device.js`, then `app/js/gfx/webgpu.js`, `webgl2.js`, and `software.js`. Find the actual backend selection and call sites. Compare the contract, signatures, supported formats, defaults, state, resource lifecycle and failure paths; check whether a capability is optional or backend-specific before calling it drift. Use existing graphics tests and, when possible, real relevant-backend visual/runtime checks. A method name match alone does not prove equivalent rendering.

## World height and sections

Find the dimension metadata, coordinate transforms, chunk/section reads, writes, mesh and network boundaries for the affected path. Distinguish absolute block Y, signed section Y, relative array index, local block Y, and already-offset values. Trace the source of the minimum height: do not blindly add or subtract 64, since dimensions and representations vary. Test negative and boundary values including minimum Y, section edges and maximum Y, and round trips where applicable. Flag uncertain conversions as candidates, not proven defects.

## Protocol 777

Start by searching `app/js/net/` and the project's tests and documentation for protocol 777 and the relevant packet; older notes may name files that no longer exist. Trace each packet by connection state, direction, ID, encode/decode and dispatch, identifying whether the counterpart belongs to a remote server, local server, fixture or another layer. A missing local sender or handler is not automatically a bug. Verify packet layouts using the project's current evidence and tests, not the name alone. Report loopback/synthetic checks separately from a live server test.

## Mod API and module surface

Start with `app/js/modules/mod-api.js`, `game-api.js`, `runtime.js`, and `module-types.js`. Inspect the exports, runtime registration, exposed objects, permissions and lifecycle, then search consumers, examples and tests. Distinguish public mod API from internal module exports and dynamic calls; absence from a text search is not proof that nothing invokes it. Check compatibility, cleanup and save behavior when changing an exposed contract.

## Evidence and validation

For each conclusion, record source locations, observed behavior, tests or reproduction, and uncertainty. Run focused tests first and the main `npm test` suite where practical. A successful static search, synthetic test, or old note is not a substitute for a browser/GPU or live multiplayer run when that behavior is the issue. The field guide does not provide an automatic ownership map, registry graph, parity checker, height linter, packet audit or API inventory.
