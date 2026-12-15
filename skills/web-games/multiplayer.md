# Multiplayer, rankings and cloud saves

> **Experimental, work in progress.** These rules come from studying other projects. We have not yet shipped a full
> multiplayer game with this skill. Tell the person, and do not promise what you have not tested.

| They want | Ghosty agent | Terminal | On the server |
|---|---|---|---|
| Live rooms | `site_publish` with `app.template: "tiempo-real"` | `starter/` + a Durable Object | One instance per room (`/ws/<code>`) |
| Ranking, cloud save | `app.template: "datos"` | `starter/` + a Durable Object | One instance with its own SQLite |

In `wrangler.jsonc`:

```jsonc
"durable_objects": { "bindings": [{ "name": "ROOMS", "class_name": "Room" }] },
"migrations": [{ "tag": "v1", "new_sqlite_classes": ["Room"] }]
```

Web APIs only: no `ws`, no socket.io, no Node modules, no D1, KV or R2.

## Rules

1. **The server decides.** Clients send intentions (`{type:"move", dir}`), never results (`{score: 999}`).
2. **Rooms sleep.** Accept with `ctx.acceptWebSocket()`. No `setInterval` in an empty or idle room: the clock runs
   only during a match and stops when the last player leaves or after 60 s idle.
3. **Memory is empty after waking up.** Keep identity in `ws.serializeAttachment` (16 KB max) and the match in
   SQLite; rebuild both in the constructor. A `Map` of players in memory is lost.
4. **Turns and countdowns** use ONE alarm (`ctx.storage.setAlarm`), set to the nearest deadline.
5. **Movement**: 10–20 messages per second, not one per frame. Move your own player at once, interpolate the rest.
6. **Reconnection**: keep a player token in `localStorage` and hold the seat for 60 s. Retry at 250 ms, 500 ms, 1 s,
   2 s, then every 4 s, with a visible "Reconnecting…".
7. **Drop the socket after 3 minutes in a hidden tab**, and rejoin when it comes back.
8. **Limits**: ignore messages over 32 KB or above 24 per second per player. Names ≤ 24 characters, rendered with
   `textContent`.
9. **Save** when the round ends and at most once per second. Never per frame.
10. **Rankings**: the server computes or caps the score. Keep each player's best and show the top 20.

## Joining

A short code and a shareable link (`?room=ABCD`) with a copy button. Whoever arrives first can play while waiting.

## Test it

Two connections in one room: both join, one acts and the other sees it; one leaves and comes back to the same seat. If
you only tested with one, say so. The playtest checks the screen, not the multiplayer.
