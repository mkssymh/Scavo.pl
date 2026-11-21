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

document.querySelectorAll(".carousel").forEach((carousel) => {
    const slides = Array.from(carousel.querySelectorAll(".carousel__slide"));
    const previousButton = carousel.querySelector(".carousel__button--previous");
    const nextButton = carousel.querySelector(".carousel__button--next");
    const counter = carousel.querySelector(".carousel__counter");

    if (slides.length < 2 || !previousButton || !nextButton || !counter) {
        return;
    }

    let activeIndex = 0;

    const showSlide = (index) => {
        activeIndex = (index + slides.length) % slides.length;
        const previousIndex = (activeIndex + slides.length - 1) % slides.length;
        const nextIndex = (activeIndex + 1) % slides.length;

        slides.forEach((slide, slideIndex) => {
            const isActive = slideIndex === activeIndex;
            const isPrevious = slideIndex === previousIndex;
            const isNext = slideIndex === nextIndex && !isPrevious;

            slide.classList.toggle("is-previous", isPrevious);
            slide.classList.toggle("is-active", isActive);
            slide.classList.toggle("is-next", isNext);
            slide.setAttribute("aria-hidden", String(!isActive));
        });

        counter.textContent = `${activeIndex + 1} / ${slides.length}`;
    };

    previousButton.addEventListener("click", () => showSlide(activeIndex - 1));
    nextButton.addEventListener("click", () => showSlide(activeIndex + 1));

    showSlide(activeIndex);
    carousel.classList.add("is-ready");
});
