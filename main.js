const menuItems = document.querySelectorAll(".menu-item");
const menus = document.querySelectorAll("[data-content]");
const header = document.querySelector(".header__nav-wrapper");

let activeMenu = "products";

function showMenu(name) {
  menus.forEach((menu) => {
    menu.classList.toggle("active", menu.dataset.content === name);
  });
  activeMenu = name;
}

showMenu(activeMenu);

menuItems.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    const menuName = item.dataset.menu;

    if (!menuName) return;

    showMenu(menuName);
  });
});

header.addEventListener("mouseleave", () => {
  showMenu(activeMenu);
});
