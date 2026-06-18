const burger = document.getElementById("burger");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const icon = burger.querySelector("i");

let isOpen = false;

burger.addEventListener("click", toggleMenu)

function toggleMenu() {
    isOpen = !isOpen

    sidebar.classList.toggle("translate-x-full");

    overlay.classList.toggle("opacity-0");
    overlay.classList.toggle("invisible");


    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
};


