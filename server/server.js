const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

const categories = [
  { id: 1, name: 'Зелений чай', count: 12, color: '#6B8F71' },
  { id: 2, name: 'Чорний чай', count: 9, color: '#6B8F71' },
  { id: 3, name: 'Улун', count: 7, color: '#6B8F71' },
  { id: 4, name: 'Посуд', count: 15, color: '#6B8F71' },
];

const products = [
  { id: 1, title: 'Лунцзін, 100 г', category: 'Зелений чай', price: 320, color: '#fff', image: '/images/tea1.png' },
  { id: 2, title: 'Дянь Хун, 100 г', category: 'Чорний чай', price: 280, color: '#fff', image: '/images/tea2.png' },
  { id: 3, title: 'Те Гуань Інь, 100 г', category: 'Улун', price: 410, color: '#fff', image: '/images/tea3.png' },
  { id: 4, title: 'Гайвань 150 мл', category: 'Посуд', price: 540, color: '#4A6670', image: '/images/kryzhga.png' },
  { id: 5, title: 'Сенча, 100 г', category: 'Зелений чай', price: 260, color: '#e8efe3' },
  { id: 6, title: 'Матча, 50 г', category: 'Зелений чай', price: 450, color: '#e8efe3' },
  { id: 7, title: 'Ерл Грей, 100 г', category: 'Чорний чай', price: 240, color: '#f3e6dc' },
  { id: 8, title: 'Ассам, 100 г', category: 'Чорний чай', price: 220, color: '#f3e6dc' },
  { id: 9, title: 'Да Хун Пао, 100 г', category: 'Улун', price: 520, color: '#efe9d8' },
  { id: 10, title: 'Молочний улун, 100 г', category: 'Улун', price: 390, color: '#efe9d8' },
  { id: 11, title: 'Чайник глиняний 300 мл', category: 'Посуд', price: 680, color: '#dfe6e8' },
  { id: 12, title: 'Чахай (глечик) 400 мл', category: 'Посуд', price: 350, color: '#dfe6e8' },
];

const DELAY = 600;

app.get('/api/categories', (req, res) => {
  setTimeout(() => res.json(categories), DELAY);
});

app.get('/api/products', (req, res) => {
  const { search = '', category, minPrice, maxPrice } = req.query;

  const result = products.filter((p) => {
    const text = (p.title + ' ' + p.category).toLowerCase();
    const okSearch = text.includes(search.toLowerCase());
    const okCategory = !category || p.category === category;
    const okMin = !minPrice || p.price >= Number(minPrice);
    const okMax = !maxPrice || p.price <= Number(maxPrice);
    return okSearch && okCategory && okMin && okMax;
  });

  setTimeout(() => res.json(result), DELAY);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: 'Not found' });
  setTimeout(() => res.json(product), DELAY);
});

app.listen(5000, () => console.log('API: http://localhost:5000'));