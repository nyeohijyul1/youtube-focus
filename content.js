(async () => {
    const { enabled = true } =
        await chrome.storage.local.get("enabled");

    update(enabled);
})();

function update(enabled) {
    document.documentElement.classList.toggle(
        "focus-mode",
        enabled
    );
}

chrome.runtime.onMessage.addListener((message) => {
    if (message.type === "focus-mode") {
        update(message.enabled);
    }
});

if (location.pathname.endsWith("/shorts")) {
    // history.back();

    let index = location.pathname.indexOf("/shorts");
    // history.pushState(null, null, location.pathname.slice(null, index))
    location.href='https://www.youtube.com' + location.pathname.slice(null, index);
}