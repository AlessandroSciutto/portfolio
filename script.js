/* ==========================================
   AS STUDIO
   script.js
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ===========================
       MENU ATTIVO
    =========================== */

    const links = document.querySelectorAll(".menu a");

    links.forEach(link => {

        link.addEventListener("click", () => {

            links.forEach(item => item.classList.remove("active"));

            link.classList.add("active");

        });

    });


    /* ===========================
       ANIMAZIONE SCROLL
    =========================== */

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {

        threshold: 0.15

    });

    document.querySelectorAll("section").forEach(section => {

        section.classList.add("hidden");

        observer.observe(section);

    });


    /* ===========================
       NAVBAR SCROLL
    =========================== */

    window.addEventListener("scroll", () => {

        const header = document.querySelector("header");

        if (window.scrollY > 80) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    });


    /* ===========================
       SCROLL TOP
    =========================== */

    const topButton = document.createElement("button");

    topButton.innerHTML = "↑";

    topButton.className = "scroll-top";

    document.body.appendChild(topButton);

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            topButton.classList.add("show");

        } else {

            topButton.classList.remove("show");

        }

    });

    topButton.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });


    /* ===========================
       EFFETTO CARD
    =========================== */

    const cards = document.querySelectorAll(".card,.portfolio-box");

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-12px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });

});


/* ==========================================
   LIGHTBOX
========================================== */

const immagini = document.querySelectorAll(".portfolio img");

if (immagini.length > 0) {

    const lightbox = document.createElement("div");

    lightbox.id = "lightbox";

    lightbox.innerHTML = "<img>";

    document.body.appendChild(lightbox);

    const img = lightbox.querySelector("img");

    immagini.forEach(foto => {

        foto.addEventListener("click", () => {

            lightbox.classList.add("active");

            img.src = foto.src;

        });

    });

    lightbox.addEventListener("click", () => {

        lightbox.classList.remove("active");

    });

}
