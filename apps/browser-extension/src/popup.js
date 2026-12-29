
const statusText = document.getElementById("statusText");
const indicator = document.getElementById("indicator");
const toggleButton = document.getElementById("toggleButton");
const blockedCountElement = document.getElementById("blockedCount");
const toggleSwitch = document.getElementById("toggleSwitch");
const buttonText = document.getElementById("buttonText");
const logoDot = document.getElementById("logoDot");

let protectionEnabled = true;

function updateDisplay() {
  statusText.textContent = protectionEnabled
    ? "Protection is ON"
    : "Protection is OFF";

  indicator.className = protectionEnabled
    ? "indicator active"
    : "indicator inactive";

  buttonText.textContent = protectionEnabled
    ? "Turn Protection Off"
    : "Turn Protection On";

  toggleSwitch.checked = protectionEnabled;
  logoDot.hidden = !protectionEnabled;
}

async function updateBlockedCount() {
  try {
    if (!chrome.declarativeNetRequest.getMatchedRules) {
      blockedCountElement.textContent = "–";
      return;
    }

    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const result = await chrome.declarativeNetRequest.getMatchedRules({ tabId: tab.id });

    const count = result.rulesMatchedInfo.length;

    blockedCountElement.textContent = count.toLocaleString();
  } catch (error) {
    console.error("Could not load blocked requests:", error);
    blockedCountElement.textContent = "–";
  }
}

async function initialize() {
  try {
    const data = await chrome.storage.local.get({
      protectionEnabled: true
    });

    protectionEnabled = data.protectionEnabled;

    updateDisplay();
    await updateBlockedCount();

    const { rulesetError } = await chrome.storage.local.get({ rulesetError: "" });
    if (rulesetError) statusText.textContent = "Filter lists not loaded (rule limit)";

    toggleButton.disabled = toggleSwitch.disabled = false;
  } catch (error) {
    statusText.textContent = "Unable to load settings";
    toggleButton.disabled = toggleSwitch.disabled = true;
    console.error(error);
  }
}

async function toggleProtection() {
  toggleButton.disabled = toggleSwitch.disabled = true;

  const nextState = !protectionEnabled;

  try {
    await chrome.storage.local.set({ protectionEnabled: nextState });
    const result = await chrome.runtime.sendMessage({ type: "sync" });
    if (result?.error) throw new Error(result.error);

    protectionEnabled = nextState;
    updateDisplay();

    // Content scripts take effect after a reload.
    await chrome.tabs.reload();
  } catch (error) {
    console.error("Could not update protection:", error);
    toggleSwitch.checked = protectionEnabled;
    statusText.textContent = "Could not change protection";
  } finally {
    toggleButton.disabled = toggleSwitch.disabled = false;
  }
}

toggleButton.addEventListener("click", toggleProtection);
toggleSwitch.addEventListener("change", toggleProtection);

initialize();
