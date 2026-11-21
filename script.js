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

    if (slides.length < 2 || !previousButton || !nextButton) {
        return;
    }

    let activeIndex = 0;
    let isAnimating = false;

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

            const photo = slide.querySelector(".photo");
            if (photo) {
                if (isActive) {
                    photo.setAttribute("role", "button");
                    photo.setAttribute("tabindex", "0");
                } else {
                    photo.removeAttribute("role");
                    photo.removeAttribute("tabindex");
                }
            }
        });
    };

    previousButton.addEventListener("click", () => {
        if (isAnimating) return;
        isAnimating = true;
        showSlide(activeIndex - 1);
        window.setTimeout(() => { isAnimating = false; }, 380);
    });

    nextButton.addEventListener("click", () => {
        if (isAnimating) return;
        isAnimating = true;
        showSlide(activeIndex + 1);
        window.setTimeout(() => { isAnimating = false; }, 380);
    });

    showSlide(activeIndex);
    carousel.classList.add("is-ready");
});

const photoLightbox = document.querySelector("#photo-lightbox");

if (photoLightbox) {
    const lightboxImage = photoLightbox.querySelector(".photo-lightbox__image");
    const closeButton = photoLightbox.querySelector(".photo-lightbox__close");

    document.querySelectorAll(".carousel__slide.is-active .photo").forEach((photo) => {
        photo.setAttribute("role", "button");
        photo.setAttribute("tabindex", "0");
    });

    document.querySelectorAll(".carousel").forEach((carousel) => {
        const slides = Array.from(carousel.querySelectorAll(".carousel__slide"));

        slides.forEach((slide) => {
            const photo = slide.querySelector(".photo");
            if (!photo) return;

            const openPhoto = () => {
                const activeSlide = slide.closest(".carousel").querySelector(".carousel__slide.is-active") || slide;
                if (slide !== activeSlide) return;

                lightboxImage.src = photo.currentSrc || photo.src;
                lightboxImage.alt = photo.alt;
                photoLightbox.showModal();
            };

            photo.addEventListener("click", openPhoto);
            photo.addEventListener("keydown", (event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openPhoto();
                }
            });
        });
    });

    closeButton.addEventListener("click", () => photoLightbox.close());
    photoLightbox.addEventListener("click", (event) => {
        if (event.target === photoLightbox) photoLightbox.close();
    });
}
