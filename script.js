/* burger menu */

const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#main-nav");

if (toggle && nav) {
    toggle.addEventListener("click", () => {
        const isOpen = toggle.getAttribute("aria-expanded") === "true";

        toggle.setAttribute("aria-expanded", String(!isOpen));
        toggle.setAttribute("aria-label", isOpen ? "Otwórz menu" : "Zamknij menu");
        nav.classList.toggle("is-open", !isOpen);
    });

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            toggle.setAttribute("aria-expanded", "false");
            toggle.setAttribute("aria-label", "Otwórz menu");
            nav.classList.remove("is-open");
        });
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth >= 768) {
            toggle.setAttribute("aria-expanded", "false");
            toggle.setAttribute("aria-label", "Otwórz menu");
            nav.classList.remove("is-open");
        }
    });
}
