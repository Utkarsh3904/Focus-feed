console.log("[LinkedIn AdBlocker] Running content script");

function removeAds() {
  const spans = document.querySelectorAll("span");

  spans.forEach(span => {
    if (span.innerText?.trim() === "Promoted") {

      // Try multiple modern container selectors
      let card =
        span.closest("div[data-id]") ||
        span.closest("div.feed-shared-update-v2") ||
        span.closest("div.artdeco-card");

      // Fallback: climb DOM safely
      if (!card) {
        let node = span;
        for (let i = 0; i < 8 && node; i++) {
          node = node.parentElement;
          if (node?.tagName === "DIV") {
            card = node;
          }
        }
      }

      if (card) {
        card.style.display = "none";
        console.log("[LinkedIn AdBlocker] Ad removed");
      }
    }
  });
}

// Initial cleanup
removeAds();

// Watch for infinite scroll updates
const observer = new MutationObserver(removeAds);

observer.observe(document.body, {
  childList: true,
  subtree: true
});
