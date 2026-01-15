chrome.webNavigation.onCommitted.addListener((details) => {
  if (details.frameId !== 0) return;

  try {
    const url = new URL(details.url);

    if (url.hostname === "www.linkedin.com") {
      console.log("[LinkedIn AdBlocker] Injecting script");

      chrome.scripting.executeScript({
        target: { tabId: details.tabId },
        files: ["linkedin.js"]
      });
    }
  } catch (err) {
    console.error("[LinkedIn AdBlocker] URL parse error", err);
  }
});
