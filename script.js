const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#primary-nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}
const search = document.querySelector("#guide-search");
const cards = [...document.querySelectorAll(".guide-card")];
const filters = [...document.querySelectorAll(".filter-button")];
const noResults = document.querySelector("#no-results");
let activeFilter = "all";
function filterGuides() {
  const term = (search?.value || "").trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const matchesText = !term || card.textContent.toLowerCase().includes(term);
    const show = matchesCategory && matchesText;
    card.hidden = !show;
    if (show) visible += 1;
  });
  if (noResults) noResults.hidden = visible !== 0;
}
filters.forEach(button => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  filters.forEach(item => item.classList.toggle("active", item === button));
  filterGuides();
}));
search?.addEventListener("input", filterGuides);
const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());
