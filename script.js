// ========================================
// MOBILE NAVIGATION
// ========================================

const menuToggle =
    document.querySelector(".menu-toggle");

const navMenu =
    document.querySelector(".nav-menu");


if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        if (navMenu.classList.contains("active")) {

            menuToggle.textContent = "✕";

        } else {

            menuToggle.textContent = "☰";

        }

    });


    // Close menu after selecting a section

    document
        .querySelectorAll(".nav-menu a")
        .forEach(link => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("active");

                menuToggle.textContent = "☰";

            });

        });

}


// ========================================
// NAVBAR SCROLL EFFECT
// ========================================

const navbar =
    document.querySelector(".navbar");


window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 10px 35px rgba(30,30,30,0.10)";

    } else {

        navbar.style.boxShadow =
            "none";

    }

});


// ========================================
// CERTIFICATE FILTER
// ========================================

const filterButtons =
    document.querySelectorAll(".filter-btn");

const certificateCards =
    document.querySelectorAll(".certificate-card");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const filter =
            button.dataset.filter;


        // Active button

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");


        // Filter cards

        certificateCards.forEach(card => {

            const category =
                card.dataset.category;


            if (
                filter === "all" ||
                category === filter
            ) {

                card.style.display =
                    "flex";

            } else {

                card.style.display =
                    "none";

            }

        });

    });

});


// ========================================
// CERTIFICATE MODAL
// ========================================

const modal =
    document.querySelector(".certificate-modal");

const modalTitle =
    document.querySelector(".modal-title");

const modalIssuer =
    document.querySelector(".modal-issuer");

const modalBadge =
    document.querySelector(".modal-badge");

const modalDate =
    document.querySelector(".modal-date");

const modalCounter =
    document.querySelector(".modal-counter");

const modalOpenTab =
    document.querySelector(".modal-open-tab");

const modalImage =
    document.querySelector(".modal-image");

const modalImageWrap =
    document.querySelector(".modal-image-wrap");

const modalNote =
    document.querySelector(".modal-note");

const modalClose =
    document.querySelector(".modal-close");

const modalPrev =
    document.querySelector(".modal-prev");

const modalNext =
    document.querySelector(".modal-next");


const certificateGallery =
    Array.from(
        document.querySelectorAll(
            "#certificates .cert-trigger"
        )
    ).map(btn => ({
        title: btn.dataset.title || "",
        issuer: btn.dataset.issuer || "",
        category: btn.dataset.category || "Certificate",
        date: btn.dataset.date || "",
        details: btn.dataset.details || "",
        image: btn.dataset.image || ""
    }));

let activeCertIndex = 0;


function renderModalCertificate(item, index) {

    if (!modal || !item) return;

    modalTitle.textContent =
        item.title;

    modalIssuer.textContent =
        item.issuer;

    if (modalBadge) {
        modalBadge.textContent =
            item.category || "Certificate";
    }

    if (modalDate) {
        modalDate.textContent =
            item.date || "";
    }

    if (modalCounter && certificateGallery.length > 0) {
        const displayIndex =
            String(index + 1).padStart(2, "0");
        const total =
            String(certificateGallery.length).padStart(2, "0");
        modalCounter.textContent =
            `${displayIndex} / ${total}`;
    }

    if (modalNote) {
        modalNote.textContent =
            item.details || "";
    }

    if (modalOpenTab) {
        if (item.image) {
            modalOpenTab.href =
                item.image;
            modalOpenTab.style.display =
                "inline-flex";
        } else {
            modalOpenTab.style.display =
                "none";
        }
    }

    if (modalImage && modalImageWrap) {

        if (item.image) {

            modalImage.style.animation =
                "none";
            void modalImage.offsetWidth;
            modalImage.style.animation =
                "";

            modalImage.src =
                item.image;

            modalImage.alt =
                item.title;

            modalImageWrap.style.display =
                "flex";

        } else {

            modalImage.removeAttribute("src");

            modalImageWrap.style.display =
                "none";

        }

    }

}


function openCertificateModal(item, index = 0) {

    if (!modal) return;

    activeCertIndex = index;

    renderModalCertificate(item, activeCertIndex);

    modal.classList.add("show");

    document.body.style.overflow = "hidden";

}


function closeCertificateModal() {

    if (!modal) return;

    modal.classList.remove("show");

    document.body.style.overflow = "";

}


function stepCertificateModal(delta) {

    if (certificateGallery.length === 0) return;

    activeCertIndex =
        (activeCertIndex + delta + certificateGallery.length) %
        certificateGallery.length;

    renderModalCertificate(
        certificateGallery[activeCertIndex],
        activeCertIndex
    );

}


document.addEventListener("click", event => {

    const button =
        event.target.closest(".cert-trigger, .certificate-view");

    if (!button) return;

    const parsedIndex =
        Number.parseInt(button.dataset.certIndex, 10);

    const index =
        Number.isNaN(parsedIndex) ? 0 : parsedIndex;

    const item = {
        title: button.dataset.title || "",
        issuer: button.dataset.issuer || "",
        category: button.dataset.category || "Certificate",
        date: button.dataset.date || "",
        details: button.dataset.details || "",
        image: button.dataset.image || ""
    };

    openCertificateModal(item, index);

});


if (modalPrev) {

    modalPrev.addEventListener("click", () => {

        stepCertificateModal(-1);

    });

}


if (modalNext) {

    modalNext.addEventListener("click", () => {

        stepCertificateModal(1);

    });

}


if (modalClose) {

    modalClose.addEventListener("click", closeCertificateModal);

}


if (modal) {

    modal.addEventListener("click", event => {

        if (event.target === modal) {

            closeCertificateModal();

        }

    });

}


// ========================================
// KEYBOARD SHORTCUTS FOR MODAL
// ========================================

document.addEventListener("keydown", event => {

    if (!modal || !modal.classList.contains("show")) return;

    if (event.key === "Escape") {

        closeCertificateModal();

    } else if (event.key === "ArrowLeft") {

        stepCertificateModal(-1);

    } else if (event.key === "ArrowRight") {

        stepCertificateModal(1);

    }

});


// ========================================
// SCROLL REVEAL
// ========================================

const revealElements =
    document.querySelectorAll(
        ".section, .resume-section"
    );


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});