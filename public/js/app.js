function initViewPage() {
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  const grid = document.getElementById("modelsGrid");
  const countLabel = document.getElementById("countLabel");
  const totalLabel = document.getElementById("totalLabel");

  function render() {
    const searchValue = searchInput.value.trim().toLowerCase();
    const sortValue = sortSelect.value;

    let result = models.slice();

    if (searchValue) {
      result = result.filter(function (m) {
        return m.name.toLowerCase().includes(searchValue) ||
          m.material.toLowerCase().includes(searchValue);
      });
    }

    if (sortValue === "price-asc") {
      result.sort(function (a, b) { return a.price - b.price; });
    } else if (sortValue === "price-desc") {
      result.sort(function (a, b) { return b.price - a.price; });
    } else if (sortValue === "size-asc") {
      result.sort(function (a, b) { return a.size - b.size; });
    } else if (sortValue === "size-desc") {
      result.sort(function (a, b) { return b.size - a.size; });
    } else if (sortValue === "name-asc") {
      result.sort(function (a, b) { return a.name.localeCompare(b.name); });
    }

    let html = "";
    let totalPrice = 0;

    for (let i = 0; i < result.length; i++) {
      const model = result[i];
      const statusText = model.status === "sold" ? "Продано" : "В наявності";

      html += '<div class="model-card">' +
        '<h3>' + model.name + '</h3>' +
        '<p>Площа: ' + model.size + ' м²</p>' +
        '<p>Матеріал: ' + model.material + '</p>' +
        '<p class="price">€' + model.price + '</p>' +
        '<span class="status ' + model.status + '">' + statusText + '</span>' +
      '</div>';

      totalPrice += model.price;
    }

    if (result.length === 0) {
      html = '<p class="empty">Нічого не знайдено</p>';
    }

    grid.innerHTML = html;
    countLabel.textContent = "Показано: " + result.length + " моделей";
    totalLabel.textContent = "Загальна вартість: €" + totalPrice;
  }

  searchInput.addEventListener("input", render);
  sortSelect.addEventListener("change", render);

  render();
}

if (document.getElementById("modelsGrid")) {
  initViewPage();
}
