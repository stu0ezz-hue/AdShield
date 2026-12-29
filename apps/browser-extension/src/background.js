const RULESETS = ["adshield_rules", "easylist_rules", "easyprivacy_rules"];
const YOUTUBE = ["*://*.youtube.com/*", "*://*.youtube-nocookie.com/*"];
const SCRIPTS = [
  { id: "cosmetic", matches: ["http://*/*", "https://*/*"], js: ["src/content.js"],
    allFrames: true, runAt: "document_start" },
  { id: "youtube-main", matches: YOUTUBE, js: ["src/youtube-main.js"],
    allFrames: true, runAt: "document_start", world: "MAIN" },
  { id: "youtube-dom", matches: YOUTUBE, js: ["src/youtube-dom.js"],
    allFrames: true, runAt: "document_start" }
];

async function applyState() {
  const { protectionEnabled } = await chrome.storage.local.get({ protectionEnabled: true });
  let error = "";

  try {
    await chrome.declarativeNetRequest.updateEnabledRulesets(
      protectionEnabled ? { enableRulesetIds: RULESETS } : { disableRulesetIds: RULESETS }
    );
  } catch (e) {
    // Usually the browser-wide static rule limit, shared with other blockers.
    error = e.message;
    console.error("Rulesets:", e);
  }

  await chrome.scripting.unregisterContentScripts();
  if (protectionEnabled) await chrome.scripting.registerContentScripts(SCRIPTS);

  await chrome.declarativeNetRequest.setExtensionActionOptions({ displayActionCountAsBadgeText: true });
  await chrome.storage.local.set({ rulesetError: error });
  return { error };
}

// Run one state change at a time.
let queue = Promise.resolve();
const sync = () => (queue = queue.catch(() => {}).then(applyState));

chrome.runtime.onInstalled.addListener(sync);
chrome.runtime.onStartup.addListener(sync);

let data;
const loadData = () =>
  (data ??= fetch(chrome.runtime.getURL("cosmetic/specific.json")).then((r) => r.json()));

// "a.b.example.com" -> itself, its parents, and "example.*" style entries
function hostKeys(host) {
  const parts = host.split(".");
  return parts.flatMap((_, i) => {
    const d = parts.slice(i);
    return d.length > 1 ? [d.join("."), `${d.slice(0, -1).join(".")}.*`] : [d[0]];
  });
}

async function hideAds(host, target) {
  const { specific, exceptions, conditional, noGeneric, noHide } = await loadData();
  const keys = hostKeys(host);
  if (keys.some((k) => noHide.includes(k))) return;

  const excepted = new Set(keys.flatMap((k) => exceptions[k] ?? []));
  const useGeneric = !keys.some((k) => noGeneric.includes(k));
  const selectors = [
    ...keys.flatMap((k) => specific[k] ?? []),
    ...(useGeneric ? conditional : [])
  ].filter((s) => !excepted.has(s));

  if (useGeneric) {
    await chrome.scripting.insertCSS({ target, files: ["cosmetic/generic.css"], origin: "USER" });
  }
  if (selectors.length) {
    const css = selectors.map((s) => `${s}{display:none!important}`).join("\n");
    await chrome.scripting.insertCSS({ target, css, origin: "USER" });
  }
}

chrome.runtime.onMessage.addListener((message, sender, respond) => {
  if (message.type === "sync") {
    sync().then(respond, (e) => respond({ error: e.message }));
    return true;
  }
  if (message.type === "hide" && sender.tab) {
    hideAds(message.host, { tabId: sender.tab.id, frameIds: [sender.frameId] })
      .catch((e) => console.debug("hide:", e.message));
  }
});
