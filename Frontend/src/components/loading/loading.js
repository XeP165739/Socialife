// loading.js
// Reusable loading UI for the whole app — one singleton, two ways to use it:
//
//   const loading = Loading();
//   loading.show("Verifying...");         // full-page blurred overlay
//   loading.hide();
//
//   loading.set_button(submitBtn, true, "Verifying...");  // inline button spinner
//   loading.set_button(submitBtn, false);                 // restores original label
//
// Drop this into any *.helper.js the same way verify.helper.js does below —
// it mounts itself once (appended to <body> lazily) no matter how many
// forms import it.
import style from "./loading.module.css";
import { set_button_loading } from "./loading.helper";

let instance = null;

export default function Loading() {
    if (instance) return instance;

    const root = document.createElement("div");
    root.className = style["overlay"];
    root.innerHTML = `
        <div class="${style["panel"]}">
            <span class="${style["spinner"]}"></span>
            <p class="${style["message"]}" id="loadingMessage"></p>
        </div>
    `;
    document.body.appendChild(root);

    const message_el = root.querySelector("#loadingMessage");

    function show(message = "") {
        message_el.textContent = message;
        message_el.style.display = message ? "block" : "none";
        root.classList.add(style["is-open"]);
    }

    function hide() {
        root.classList.remove(style["is-open"]);
    }

    function set_button(button, is_loading, loading_text) {
        set_button_loading(style, button, is_loading, loading_text);
    }

    instance = { show, hide, set_button };
    return instance;
}
