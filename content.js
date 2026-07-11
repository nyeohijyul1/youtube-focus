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