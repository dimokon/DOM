// 1. Select your button and your menu
const menuBtn = document.querySelector("#menu-bar");
const navMenu = document.querySelector(".nav-capsule");

// 2. Add the listener (The "switch")
menuBtn.addEventListener("click", () => {
  // 3. Toggle the 'active' class on the menu
  navMenu.classList.toggle("active");
});

const toggleTheme = document.getElementById("toggle");

toggleTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
