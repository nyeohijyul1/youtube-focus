const observer = new MutationObserver(() => {
  const shorts = document.querySelector('ytd-shorts')?.querySelector('#shorts-inner-container');
  if (shorts) {
    shorts.addEventListener("wheel", (e) => {
        if (e.target.closest("#anchored-panel")) return;
        e.preventDefault();
        e.stopPropagation();
    }, {
        capture: true,
        passive: false
    });
  }
});

observer.observe(document, {
  childList: true,
  subtree: true
});

window.addEventListener("keydown", (e) => {
    if (e.key == "ArrowDown" || e.key == "ArrowUp") {
        if (e.target.closest("yt-searchbox")) return;
        e.preventDefault();
        e.stopPropagation();
    }
}, {
    capture: true,
    passive: false
})