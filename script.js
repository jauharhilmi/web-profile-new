/* =========================================
   1. MENU NAVIGASI MOBILE
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

function closeMenu() {
    navMenu.classList.remove("open");
    document.body.classList.remove("menu-open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
}

menuToggle.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("open");

    document.body.classList.toggle("menu-open", isOpen);

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

// Tutup menu setelah salah satu navigasi diklik
navLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
});

// Tutup menu jika layar kembali ke ukuran desktop
window.addEventListener("resize", function () {
    if (window.innerWidth > 700) {
        closeMenu();
    }
});


/* =========================================
   2. NAVBAR SAAT SCROLL
========================================= */

const navbar = document.querySelector(".navbar");

function updateNavbar() {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
}

window.addEventListener("scroll", updateNavbar);

updateNavbar();


/* =========================================
   3. ANIMASI REVEAL SAAT SCROLL
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const observerOptions = {
    threshold: 0.12
};

const revealObserver = new IntersectionObserver(
    function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");

                // Hentikan pengamatan setelah muncul
                observer.unobserve(entry.target);
            }

        });

    },
    observerOptions
);

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});


/* =========================================
   4. NAVIGASI AKTIF
========================================= */

const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                const currentId = entry.target.id;

                navLinks.forEach(function (link) {

                    const linkTarget = link.getAttribute("href");

                    link.classList.toggle(
                        "active",
                        linkTarget === "#" + currentId
                    );

                });
            }

        });

    },
    {
        rootMargin: "-35% 0px -55% 0px"
    }
);

sections.forEach(function (section) {
    sectionObserver.observe(section);
});


/* =========================================
   5. TOMBOL KEMBALI KE ATAS
========================================= */

const backToTop = document.getElementById("backToTop");

function updateBackToTop() {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
}

window.addEventListener("scroll", updateBackToTop);

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


/* =========================================
   6. TAHUN OTOMATIS DI FOOTER
========================================= */

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


/* =========================================
   7. FORM KONTAK WHATSAPP
========================================= */

// GANTI dengan nomor WhatsApp milikmu.
// Gunakan kode negara 62, tanpa tanda + atau spasi.
// Contoh format: 6281234567890

const whatsappNumber = "6285786071175";

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        alert("Mohon lengkapi semua data terlebih dahulu.");
        return;
    }

    // Periksa format nomor WhatsApp
    if (!/^62\d{8,13}$/.test(6285786071175)) {
        alert(
            "Nomor WhatsApp belum diatur. " +
            "Silakan ubah whatsappNumber di script.js."
        );
        return;
    }

    const whatsappMessage =
        `Halo, saya ${name}.\n\n` +
        `Email: ${email}\n\n` +
        `Pesan:\n${message}`;

    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber + 6285786071175
        "?text=" +
        encodeURIComponent(whatsappMessage);

    // Buka WhatsApp dengan pesan yang sudah disiapkan
    window.open(whatsappURL, "_blank", "noopener,noreferrer");

});


/* =========================================
   8. LINK WHATSAPP DI BAGIAN KONTAK
========================================= */

const whatsappLink = document.getElementById("whatsappLink");

whatsappLink.addEventListener("click", function (event) {

    event.preventDefault();

    if (!/^62\d{8,13}$/.test(6285786071175)) {
        alert(
            "Nomor WhatsApp belum diatur. " +
            "Silakan ubah whatsappNumber di script.js."
        );
        return;
    }

    window.open(
        "https://wa.me/" + 6285786071175,
        "_blank",
        "noopener,noreferrer"
    );

});