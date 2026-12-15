// Sidebar behaviour for the docs: a collapsible panel on desktop and an off-canvas
// drawer with a hamburger button on mobile. No dependencies, no build step.
(function () {
    "use strict";

    var body = document.body;
    var toggle = document.getElementById("docs-nav-toggle");
    var scrim = document.getElementById("docs-nav-scrim");
    if (!toggle || !scrim) return;

    var mobile = window.matchMedia("(max-width: 900px)");
    var storageKey = "seredis-docs-nav-collapsed";

    try {
        if (window.localStorage.getItem(storageKey) === "true") body.classList.add("docs-nav-collapsed");
    } catch (e) { /* storage may be disabled; the toggle still works for this page */ }

    function sync() {
        var open = mobile.matches
            ? body.classList.contains("docs-nav-open")
            : !body.classList.contains("docs-nav-collapsed");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }

    toggle.addEventListener("click", function () {
        if (mobile.matches) {
            body.classList.toggle("docs-nav-open");
        } else {
            var collapsed = body.classList.toggle("docs-nav-collapsed");
            try { window.localStorage.setItem(storageKey, String(collapsed)); } catch (e) { /* ignore */ }
        }
        sync();
    });

    function closeMobile() {
        body.classList.remove("docs-nav-open");
        sync();
    }

    scrim.addEventListener("click", closeMobile);

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && body.classList.contains("docs-nav-open")) {
            closeMobile();
            toggle.focus();
        }
    });

    var links = document.querySelectorAll(".docs-sidebar a");
    for (var i = 0; i < links.length; i++) {
        links[i].addEventListener("click", function () {
            if (mobile.matches) closeMobile();
        });
    }

    if (mobile.addEventListener) {
        mobile.addEventListener("change", function () {
            body.classList.remove("docs-nav-open");
            sync();
        });
    }

    sync();
})();
