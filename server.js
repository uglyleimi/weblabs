const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');


const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')))


const filePath = path.join(__dirname, 'db.json');
const saveToFile = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null), 'utf-8');
};

const fileData = fs.readFileSync(filePath, 'utf-8');
let models = JSON.parse(fileData);

app.get('/api/models', (req, res) => {
  let result = [...models];

  if (req.query.search) {
    const query = req.query.search.toLowerCase();
    result = result.filter(m =>
      m.name.toLowerCase().includes(query) ||  m.material.toLowerCase().includes(query));
  }

  const sortBy = req.query.sort;
  if (sortBy === "price-asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (sortBy === "size-asc") {
    result.sort((a, b) => a.size - b.size);
  } else if (sortBy === "size-desc") {
    result.sort((a, b) => b.size - a.size);
  } else if (sortBy === "name-asc") {
    result.sort((a, b) => a.name.localeCompare(b.name));
  }

  res.json(result);
});

app.post('/api/models', (req, res) => {

  let newId = 0;

  if (models.length > 0) {
    newId = models[models.length - 1].id + 1;
  } else {
    newId = 1;
  }

  const newModel = {
    id: newId,
    name: req.body.name,
    size: Number(req.body.size),
    price: Number(req.body.price),
    material: req.body.material,
    status: req.body.status
  };
  models.push(newModel);
    saveToFile(models);
  res.status(201).json(newModel);
});

app.put('/api/models/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = models.findIndex(m => m.id === id);

  models[index] = {
    id: id,
    name: req.body.name,
    size: Number(req.body.size),
    price: Number(req.body.price),
    material: req.body.material,
    status: req.body.status
  };
  saveToFile(models);
  res.json(models[index]);

});

app.delete('/api/models/:id', (req, res) => {
  const id = Number(req.params.id);
  const lengthBefore = models.length;
  models = models.filter(m => m.id !== id);
  if (models.length === lengthBefore) return res.status(404).json({ error: "Модель не знайдено" });
saveToFile(models);
  res.json({ message: "Успішно видалено" });

});

app.listen(PORT, () => {
  console.log(`Сервер працює на http://localhost:${PORT}`);
});
