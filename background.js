chrome.runtime.onMessage.addListener((message, sender) => {
  if (message.type === "PHISHING_RESULT" && sender.tab) {
    const tabId = sender.tab.id;
    const score = message.score;

    chrome.storage.local.set({ [tabId.toString()]: message });

    if (score >= 50) {
      chrome.action.setBadgeText({ text: score.toString(), tabId });
      chrome.action.setBadgeBackgroundColor({ color: "#b91c1c", tabId });
    } else if (score > 0) {
      chrome.action.setBadgeText({ text: score.toString(), tabId });
      chrome.action.setBadgeBackgroundColor({ color: "#d97706", tabId });
    } else {
      chrome.action.setBadgeText({ text: "OK", tabId });
      chrome.action.setBadgeBackgroundColor({ color: "#15803d", tabId });
    }
  }
});

chrome.tabs.onRemoved.addListener((tabId) => {
  chrome.storage.local.remove(tabId.toString());
});