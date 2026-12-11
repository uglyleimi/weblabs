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

function initCreatePage() {
  const form = document.getElementById("createForm");
  const nameInput = document.getElementById("name");
  const sizeInput = document.getElementById("size");
  const priceInput = document.getElementById("price");
  const materialInput = document.getElementById("material");
  const statusInput = document.getElementById("status");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const size = Number(sizeInput.value);
    const price = Number(priceInput.value);
    const material = materialInput.value;
    const status = statusInput.value;

    if (name.length < 3 || name.length > 40) {
      alert("Назва має містити від 3 до 40 символів.");
      return;
    }
    if (!size || size < 10 || size > 100) {
      alert("Площа має бути від 10 до 100 м².");
      return;
    }
    if (!price || price < 1000 || price > 100000) {
      alert("Ціна має бути від 1 000 до 100 000 €.");
      return;
    }
    if (!material) {
      alert("Оберіть матеріал.");
      return;
    }
    if (!status) {
      alert("Оберіть статус.");
      return;
    }

    let newId = 1;
    if (models.length > 0) {
      newId = models[models.length - 1].id + 1;
    }

    models.push({
      id: newId,
      name: name,
      size: size,
      price: price,
      material: material,
      status: status
    });

    alert('Модель "' + name + '" успішно додано!');
    form.reset();
  });
}

function initEditPage() {
  const modelSelect = document.getElementById("modelSelect");
  const form = document.getElementById("editForm");
  const saveBtn = document.getElementById("saveBtn");

  const nameInput = document.getElementById("name");
  const sizeInput = document.getElementById("size");
  const priceInput = document.getElementById("price");
  const materialInput = document.getElementById("material");
  const statusInput = document.getElementById("status");

  function loadModelsForSelect() {
    modelSelect.innerHTML = '<option value="" disabled selected>Оберіть модель...</option>';
    for (let i = 0; i < models.length; i++) {
      const option = document.createElement("option");
      option.value = models[i].id;
      option.textContent = models[i].name;
      modelSelect.appendChild(option);
    }
  }

  modelSelect.addEventListener("change", function () {
    const id = Number(modelSelect.value);
    let selectedModel = null;
    for (let i = 0; i < models.length; i++) {
      if (models[i].id === id) {
        selectedModel = models[i];
        break;
      }
    }
    if (!selectedModel) return;

    nameInput.value = selectedModel.name;
    sizeInput.value = selectedModel.size;
    priceInput.value = selectedModel.price;
    materialInput.value = selectedModel.material;
    statusInput.value = selectedModel.status;

    nameInput.disabled = false;
    sizeInput.disabled = false;
    priceInput.disabled = false;
    materialInput.disabled = false;
    statusInput.disabled = false;
    saveBtn.disabled = false;
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const size = Number(sizeInput.value);
    const price = Number(priceInput.value);

    if (name.length < 3 || name.length > 40) {
      alert("Назва має містити від 3 до 40 символів.");
      return;
    }
    if (!size || size < 10 || size > 100) {
      alert("Площа має бути від 10 до 100 м².");
      return;
    }
    if (!price || price < 1000 || price > 100000) {
      alert("Ціна має бути від 1 000 до 100 000 €.");
      return;
    }

    const id = Number(modelSelect.value);
    for (let i = 0; i < models.length; i++) {
      if (models[i].id === id) {
        models[i].name = name;
        models[i].size = size;
        models[i].price = price;
        models[i].material = materialInput.value;
        models[i].status = statusInput.value;
        break;
      }
    }

    alert("Зміни збережено!");
    loadModelsForSelect();
  });

  loadModelsForSelect();
}

if (document.getElementById("modelsGrid")) {
  initViewPage();
}
if (document.getElementById("createForm")) {
  initCreatePage();
}
if (document.getElementById("editForm")) {
  initEditPage();
}
