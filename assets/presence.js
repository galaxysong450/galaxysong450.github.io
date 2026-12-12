// The public static site has no shared cursor server.
window.io = function createStaticPresence() {
  return { on() {}, off() {}, emit() {} };
};
