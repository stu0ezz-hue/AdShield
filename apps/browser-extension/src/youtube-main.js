// Runs in the page itself: removes ad data before the YouTube player reads it.
(() => {
  const AD_KEYS = ["adPlacements", "adSlots", "playerAds", "adBreakHeartbeatParams"];

  function prune(obj) {
    if (!obj || typeof obj !== "object") return obj;
    for (const target of [obj, obj.playerResponse]) {
      if (target && typeof target === "object") AD_KEYS.forEach((k) => delete target[k]);
    }
    if (Array.isArray(obj)) obj.forEach((item) => item?.playerResponse && prune(item));
    return obj;
  }

  const parse = JSON.parse;
  JSON.parse = function (...args) {
    return prune(parse.apply(this, args));
  };

  const json = Response.prototype.json;
  Response.prototype.json = function () {
    return json.call(this).then(prune);
  };

  // First page load: the data is assigned by an inline script, not parsed.
  for (const name of ["ytInitialPlayerResponse", "playerResponse"]) {
    let value = prune(window[name]);
    Object.defineProperty(window, name, {
      configurable: true,
      get: () => value,
      set: (v) => { value = prune(v); }
    });
  }
})();
