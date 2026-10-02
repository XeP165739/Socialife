// loading.helper.js
// Button-level loading state. Swaps a button's label for a small spinner
// and disables it, saving the original label so it can be restored exactly
// once the request settles. Used by loading.js's set_button(), but exported
// on its own too in case a caller wants the raw behavior without the
// full-page overlay wrapper.
export function set_button_loading(style, button, is_loading, loading_text = "") {
    if (!button) return;

    if (is_loading) {
        if (button.dataset.originalLabel === undefined) {
            button.dataset.originalLabel = button.textContent;
        }
        button.disabled = true;
        button.classList.add(style["btn-is-loading"]);
        button.innerHTML = `<span class="${style["btn-spinner"]}"></span>${loading_text ? ` ${loading_text}` : ""}`;
    } else {
        button.disabled = false;
        button.classList.remove(style["btn-is-loading"]);
        button.textContent = button.dataset.originalLabel ?? button.textContent;
    }
}
