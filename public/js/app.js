function initViewPage() {
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  const grid = document.getElementById("modelsGrid");
  const countLabel = document.getElementById("countLabel");
  const totalLabel = document.getElementById("totalLabel");

  async function render() {
    const searchValue = searchInput.value.trim();
    const sortValue = sortSelect.value;

    let url = "http://localhost:3000/api/models?";
    if (searchValue) {
      url += "search=" + encodeURIComponent(searchValue) + "&";
    }
    if (sortValue) {
      url += "sort=" + encodeURIComponent(sortValue);
    }

    try {
      const response = await fetch(url);
      const models = await response.json();

      let html = "";
      let totalPrice = 0;

      for (let i = 0; i < models.length; i++) {
        let model = models[i];

        let statusText = "В наявності";
        if (model.status === "sold") {
          statusText = "Продано";
        }

        html += '<div class="model-card">' +
                  '<h3>' + model.name + '</h3>' +
                  '<p>Площа: ' + model.size + ' м²</p>' +
                  '<p>Матеріал: ' + model.material + '</p>' +
                  '<p class="price">€' + model.price + '</p>' +
                  '<span class="status ' + model.status + '">' + statusText + '</span>' +
                '</div>';

        totalPrice += model.price;
      }

      if (models.length === 0) {
        html = '<p class="empty">Нічого не знайдено</p>';
      }

      grid.innerHTML = html;
      countLabel.textContent = "Показано: " + models.length + " моделей";
      totalLabel.textContent = "Загальна вартість: €" + totalPrice;
    } catch (error) {
      console.error("Помилка завантаження даних:", error);
    }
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

  form.addEventListener("submit", async function (e) {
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

    const newModel = {
      name: name,
      size: size,
      price: price,
      material: material,
      status: status
    };

    try {
      const response = await fetch("http://localhost:3000/api/models", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newModel)
      });

      const result = await response.json();

      if (!response.ok) {
        alert("Помилка: " + (result.error || "Не вдалося додати модель"));
        return;
      }

      alert('Модель "' + result.name + '" успішно додано!');
      form.reset();
    } catch (error) {
      console.error("Помилка з'єднання:", error);
      alert("Не вдалося підключитися до сервера.");
    }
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

  let modelsList = [];

  async function loadModelsForSelect() {
    try {
      const response = await fetch("http://localhost:3000/api/models");
      modelsList = await response.json();

      modelSelect.innerHTML = '<option value="" disabled selected>Оберіть модель...</option>';
      for (let i = 0; i < modelsList.length; i++) {
        const option = document.createElement("option");
        option.value = modelsList[i].id;
        option.textContent = modelsList[i].name;
        modelSelect.appendChild(option);
      }
    } catch (error) {
      console.error("Помилка завантаження списку:", error);
    }
  }

  modelSelect.addEventListener("change", function () {
    const id = Number(modelSelect.value);
    let selectedModel = null;
    for (let i = 0; i < modelsList.length; i++) {
      if (modelsList[i].id === id) {
        selectedModel = modelsList[i];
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

  form.addEventListener("submit", async function (e) {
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
    const updatedModel = {
      name: name,
      size: size,
      price: price,
      material: materialInput.value,
      status: statusInput.value
    };

    try {
      const response = await fetch("http://localhost:3000/api/models/" + id, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedModel)
      });

      const result = await response.json();

      if (!response.ok) {
        alert("Помилка: " + (result.error || "Не вдалося оновити"));
        return;
      }

      alert("Зміни збережено!");
      loadModelsForSelect();
    } catch (error) {
      console.error("Помилка з'єднання:", error);
      alert("Не вдалося підключитися до сервера.");
    }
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
