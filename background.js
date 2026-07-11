chrome.runtime.onInstalled.addListener(() => {
  chrome.action.setBadgeText({
    text: "ON",
  });
  chrome.storage.local.set({
    enabled: true
  });
});

const youtube = 'https://www.youtube.com/'

chrome.action.onClicked.addListener(async (tab) => {
  if (tab.url.startsWith(youtube)) {
    const prevState = await chrome.action.getBadgeText({ tabId: tab.id });
    const nextState = prevState === 'ON' ? 'OFF' : 'ON';

    await chrome.action.setBadgeText({
      tabId: tab.id,
      text: nextState,
    });

    await chrome.storage.local.set({
        enabled: nextState === "ON"
    });

    chrome.tabs.sendMessage(tab.id, {
        type: "focus-mode",
        enabled: nextState === "ON"
    });
  }
});