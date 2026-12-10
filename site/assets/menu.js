(() => {
  "use strict";
  const search = document.getElementById("q");
  const sections = [...document.querySelectorAll("[data-cat]")];
  const empty = document.getElementById("none");
  const visible = document.getElementById("visible-count");
  const favoritesButton = document.getElementById("favorites-only");
  const favoritesCount = document.getElementById("favorites-count");
  const priceModes = [...document.querySelectorAll('input[name="price-mode"]')];
  const storageKey = "pizza-inntime:menu-favorites:v1";
  let favorites = new Set();
  let onlyFavorites = false;
  let priceMode = "pickup";
  const isEnglish = document.documentElement.lang.startsWith("en");

  // Local-only preference. No account, cookies, telemetry or external API.
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (Array.isArray(saved)) {
      favorites = new Set(saved.filter((value) => typeof value === "string"));
    }
  } catch {
    // Private-browsing restrictions must not break the live catalogue.
  }
  const normalize = (value) => value.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("fr-CA");

  function render() {
    const query = normalize(search.value.trim());
    let count = 0;
    for (const section of sections) {
      let inCategory = 0;
      for (const item of section.querySelectorAll(".item")) {
        const key = item.dataset.itemKey;
        const isFavorite = favorites.has(key);
        const name = item.querySelector("h3")?.textContent || "";
        const favorite = item.querySelector(".favorite-toggle");
        favorite.textContent = isFavorite ? "★" : "☆";
        favorite.setAttribute("aria-pressed", String(isFavorite));
        favorite.setAttribute("aria-label",
          isEnglish
            ? (isFavorite ? "Remove " : "Save ") + name + (isFavorite ? " from favorites" : " as a favorite")
            : (isFavorite ? "Retirer " : "Ajouter ") + name +
                (isFavorite ? " des favoris" : " aux favoris"));
        item.querySelector(".price-pickup").hidden = priceMode !== "pickup";
        item.querySelector(".price-pickup-caption").hidden = priceMode !== "pickup";
        item.querySelector(".price-delivery").hidden = priceMode !== "delivery";
        item.querySelector(".price-delivery-caption").hidden = priceMode !== "delivery";
        const matches = (!query || normalize(item.querySelector(".item-info").textContent).includes(query))
          && (!onlyFavorites || isFavorite);
        item.hidden = !matches;
        if (matches) inCategory++;
      }
      section.hidden = inCategory === 0;
      count += inCategory;
    }
    empty.hidden = count !== 0;
    visible.textContent = isEnglish ? count + " dish" + (count === 1 ? "" : "es") + " shown" : count + " plat" + (count === 1 ? "" : "s") + " affiché" + (count === 1 ? "" : "s");
    favoritesCount.textContent = String(favorites.size);
    favoritesButton.setAttribute("aria-pressed", String(onlyFavorites));
  }

  search.addEventListener("input", render);
  priceModes.forEach((radio) => radio.addEventListener("change", () => {
    if (radio.checked) {
      priceMode = radio.value;
      render();
    }
  }));
  favoritesButton.addEventListener("click", () => {
    onlyFavorites = !onlyFavorites;
    render();
  });
  document.getElementById("print-menu").addEventListener("click", () => window.print());
  document.addEventListener("click", (event) => {
    const button = event.target.closest(".favorite-toggle");
    if (!button) return;
    const key = button.closest(".item")?.dataset.itemKey;
    if (!key) return;
    if (favorites.has(key)) favorites.delete(key); else favorites.add(key);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...favorites]));
    } catch {
      // In-memory favorites still work if local storage is unavailable.
    }
    render();
  });
  render();
})();
