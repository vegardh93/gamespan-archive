// Navigation
const menuButton = document.getElementById("menu-button");
const mainNavigation = document.getElementById("main-navigation");

// Toggle the navigation menu and update its accessibility state.
function toggleNavigation() {
    const isMenuOpen = mainNavigation.classList.toggle("navigation--open");

    menuButton.setAttribute("aria-expanded", isMenuOpen);
}

menuButton.addEventListener("click", toggleNavigation);