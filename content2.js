const observer = new MutationObserver(() => {
  const shorts = document.querySelector('ytd-shorts')?.querySelector('#shorts-inner-container');
  if (shorts) {
    shorts.addEventListener("wheel", (e) => {
        // console.log("wheel");
        if (e.target.closest("#anchored-panel")) return;
        e.preventDefault();
        e.stopPropagation();
        console.log('hehe');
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
        // console.log("down");
        if (e.target.closest("yt-searchbox")) return;
        e.preventDefault();
        e.stopPropagation();
        console.log('hehehe');
    }
}, {
    capture: true,
    passive: false
})