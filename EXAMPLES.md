# Worked navigation examples

These examples illustrate how to investigate, not completed audits or test results. References point to game revision [`e797aca`](https://github.com/Ron-warrior/minecraftjs-26-3-web/tree/e797acaa2371326a105a9eb3c4c031005f9ad7a2); check the active checkout before using them.

## A block at negative Y appears in the wrong section

1. Read [`Chunk263.getState` / `setState`](https://github.com/Ron-warrior/minecraftjs-26-3-web/blob/e797acaa2371326a105a9eb3c4c031005f9ad7a2/app/js/world/chunk263.js) and trace the values passed by the affected caller. This implementation indexes with `(y - MIN_Y) >> 4`, bounds-checks the absolute Y, and uses `y & 15` locally. The engine chunk in [`chunk.js`](https://github.com/Ron-warrior/minecraftjs-26-3-web/blob/e797acaa2371326a105a9eb3c4c031005f9ad7a2/app/js/world/chunk.js) does the same thing with `(y - MIN_Y) >> 4` and `(y - MIN_Y) & 15`.
2. Inspect [`tests/test-chunk263.mjs`](https://github.com/Ron-warrior/minecraftjs-26-3-web/blob/e797acaa2371326a105a9eb3c4c031005f9ad7a2/tests/test-chunk263.mjs): it writes at -64, -49, -48 and 319 and tests column round trips. It is a starting point, not coverage of every path or dimension.
3. If an adapter or rendering path is at fault, trace its own coordinate contract and add a regression there. Run `node tests/test-chunk263.mjs` and the new relevant check when available; report the actual results. Do not insert an offset merely because a number is negative.

## A mod cannot use storage

1. Inspect `validateApiManifest`, `checkPermission`, and `attachContentApi` in [`mod-api.js`](https://github.com/Ron-warrior/minecraftjs-26-3-web/blob/e797acaa2371326a105a9eb3c4c031005f9ad7a2/app/js/modules/mod-api.js), then the actual manifest and runtime loading path (`app/js/modules/runtime.js` installs the save-data host).
2. [`tests/test-mod-api.mjs`](https://github.com/Ron-warrior/minecraftjs-26-3-web/blob/e797acaa2371326a105a9eb3c4c031005f9ad7a2/tests/test-mod-api.mjs) has permission-denial and separate per-mod data cases using an in-memory host. Run `node tests/test-mod-api.mjs` when possible. That does not prove browser persistence or the lifecycle of the user's pack; reproduce those separately if relevant.
3. Compare current behavior with `docs/modding-api.md`; do not assume its historical inventory or outstanding-work list still describes current source.

## A configuration keep-alive gets no response

1. Trace the inbound packet's connection state and direction to `CONFIG_CLIENT_IDS` in [`proto-modern.js`](https://github.com/Ron-warrior/minecraftjs-26-3-web/blob/e797acaa2371326a105a9eb3c4c031005f9ad7a2/app/js/protocol/proto-modern.js).
2. The raw TCP path in [`tcp.js`](https://github.com/Ron-warrior/minecraftjs-26-3-web/blob/e797acaa2371326a105a9eb3c4c031005f9ad7a2/app/js/net/tcp.js) (`VanillaSocket._packetModern`) dispatches configuration packets through `handleModernConfigPacket` in [`session-modern.js`](https://github.com/Ron-warrior/minecraftjs-26-3-web/blob/e797acaa2371326a105a9eb3c4c031005f9ad7a2/app/js/protocol/session-modern.js); follow its `KEEP_ALIVE` branch and returned `next` frames through the socket. [`config-session-777.js`](https://github.com/Ron-warrior/minecraftjs-26-3-web/blob/e797acaa2371326a105a9eb3c4c031005f9ad7a2/app/js/protocol/config-session-777.js) has a separate implementation and synthetic self-test; do not assume that test exercises the TCP path.
3. Confirm which session and transport the real connection uses before modifying this code. Search callers and tests, reproduce with a packet fixture, and distinguish synthetic/loopback results from a live 26.3 server.
