/* ==========================================
   WEBSITE PROGRAM STUDI BISNIS DIGITAL
   File : script.js
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ======================================
       Navbar berubah saat di-scroll
    ====================================== */

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 50) {
            navbar.classList.add("shadow");
        } else {
            navbar.classList.remove("shadow");
        }

    });

    /* ======================================
       Animasi saat card di-hover
    ====================================== */

    const cards = document.querySelectorAll(".card");

    cards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {
            card.style.transform = "translateY(-10px)";
        });

        card.addEventListener("mouseleave", function () {
            card.style.transform = "translateY(0)";
        });

    });

    /* ======================================
       Tombol Back To Top
    ====================================== */

    const buttonTop = document.createElement("button");

    buttonTop.innerHTML = "↑";
    buttonTop.id = "btnTop";

    document.body.appendChild(buttonTop);

    buttonTop.style.position = "fixed";
    buttonTop.style.bottom = "25px";
    buttonTop.style.right = "25px";
    buttonTop.style.width = "50px";
    buttonTop.style.height = "50px";
    buttonTop.style.border = "none";
    buttonTop.style.borderRadius = "50%";
    buttonTop.style.backgroundColor = "#0d6efd";
    buttonTop.style.color = "#ffffff";
    buttonTop.style.fontSize = "22px";
    buttonTop.style.cursor = "pointer";
    buttonTop.style.display = "none";
    buttonTop.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";
    buttonTop.style.transition = "0.3s";

    /* ======================================
       Tampilkan tombol saat scroll
    ====================================== */

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            buttonTop.style.display = "block";
        } else {
            buttonTop.style.display = "none";
        }

    });

    /* ======================================
       Scroll ke atas
    ====================================== */

    buttonTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    /* ======================================
       Efek klik menu navbar
    ====================================== */

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            this.classList.add("active");

        });

    });

    /* ======================================
       Menampilkan tahun otomatis di footer
    ====================================== */

    const year = new Date().getFullYear();

    const footer = document.querySelector("footer");

    if (footer) {
        footer.innerHTML += `
            <p style="margin-top:10px;">
                &copy; ${year} Program Studi Bisnis Digital.
                All Rights Reserved.
            </p>
        `;
    }

});