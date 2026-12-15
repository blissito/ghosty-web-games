// Single-player games need no server code. Multiplayer or rankings start here: see multiplayer.md.
export default {
  fetch() {
    return new Response("Not found", { status: 404 });
  },
};
