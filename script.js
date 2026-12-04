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

const cookieBanner = document.querySelector("#cookie-banner");
const cookieSettings = document.querySelector("#cookie-settings");
const cookiePolicy = document.querySelector("#cookie-policy");
const cookieSettingsForm = document.querySelector("#cookie-settings-form");

if (cookieBanner && cookieSettings && cookiePolicy && cookieSettingsForm) {
    const cookieSettingsAnalytics = cookieSettingsForm.elements.namedItem("analytics");
    const cookieSettingsMarketing = cookieSettingsForm.elements.namedItem("marketing");
    const bannerStatus = document.querySelector("#cookie-banner-status");
    const settingsStatus = document.querySelector("#cookie-settings-status");
    const consentStorageKey = "scavo-cookie-consent";

    const readSavedConsent = () => {
        try {
            const consent = JSON.parse(localStorage.getItem(consentStorageKey));
            if (consent && typeof consent.analytics === "boolean" && typeof consent.marketing === "boolean") {
                return consent;
            }
        } catch (error) {
            console.error("Nie udało się odczytać zapisanej zgody cookies.", error);
        }

        return null;
    };

    const savedConsent = readSavedConsent();
    cookieBanner.hidden = Boolean(savedConsent);
    if (savedConsent) {
        cookieSettingsAnalytics.checked = savedConsent.analytics;
        cookieSettingsMarketing.checked = savedConsent.marketing;
    }

    const saveConsent = (consent, statusElement) => {
        window.gtag("consent", "update", {
            analytics_storage: consent.analytics ? "granted" : "denied",
            ad_storage: consent.marketing ? "granted" : "denied",
            ad_user_data: consent.marketing ? "granted" : "denied",
            ad_personalization: consent.marketing ? "granted" : "denied"
        });

        try {
            localStorage.setItem(consentStorageKey, JSON.stringify(consent));
            return true;
        } catch (error) {
            console.error("Nie udało się zapisać zgody cookies.", error);
            statusElement.textContent = "Nie udało się zapisać wyboru. Sprawdź ustawienia przeglądarki i spróbuj ponownie.";
            return false;
        }
    };

    const acceptConsent = (consent) => {
        if (saveConsent(consent, bannerStatus)) {
            cookieBanner.hidden = true;
            bannerStatus.textContent = "";
        }
    };

    document.querySelector("#cookie-accept-all").addEventListener("click", () => {
        acceptConsent({ analytics: true, marketing: true });
    });

    document.querySelector("#cookie-necessary-only").addEventListener("click", () => {
        acceptConsent({ analytics: false, marketing: false });
    });

    const openSettings = () => {
        const consent = readSavedConsent();
        cookieSettingsAnalytics.checked = consent ? consent.analytics : false;
        cookieSettingsMarketing.checked = consent ? consent.marketing : false;
        settingsStatus.textContent = "";
        cookieSettings.showModal();
    };

    document.querySelector("#cookie-settings-from-banner").addEventListener("click", openSettings);
    document.querySelector("#cookie-settings-open").addEventListener("click", openSettings);

    cookieSettingsForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const consent = {
            analytics: cookieSettingsAnalytics.checked,
            marketing: cookieSettingsMarketing.checked
        };

        if (saveConsent(consent, settingsStatus)) {
            cookieSettings.close();
            cookieBanner.hidden = true;
            bannerStatus.textContent = "";
        }
    });

    document.querySelector("#cookie-settings-close").addEventListener("click", () => cookieSettings.close());

    const openPolicy = (event) => {
        event.preventDefault();
        cookiePolicy.showModal();
    };

    document.querySelector("#cookie-policy-open").addEventListener("click", openPolicy);
    document.querySelector("#cookie-policy-from-banner").addEventListener("click", openPolicy);
    document.querySelector("#cookie-policy-from-settings").addEventListener("click", openPolicy);
    document.querySelector("#cookie-policy-close").addEventListener("click", () => cookiePolicy.close());
}
