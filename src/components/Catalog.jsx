import { useState } from 'react';
import ProductCard from './ProductCard';
import Input from './Input';
import Select from './Select';
import SecondaryButton from './SecondaryButton';
import { products, categories } from '../data/products';

function Catalog() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const filtered = products.filter((p) => {
    const text = (p.title + ' ' + p.category).toLowerCase();
    const okSearch = text.includes(search.toLowerCase());
    const okCategory = category === 'all' || p.category === category;
    const okMin = minPrice === '' || p.price >= Number(minPrice);
    const okMax = maxPrice === '' || p.price <= Number(maxPrice);
    return okSearch && okCategory && okMin && okMax;
  });

  const categoryOptions = [
    { value: 'all', label: 'Усі категорії' },
    ...categories.map((c) => ({ value: c.name, label: c.name })),
  ];

  function reset() {
    setSearch('');
    setCategory('all');
    setMinPrice('');
    setMaxPrice('');
  }

  return (
    <section className="catalog">
      <h2>Каталог</h2>
      <div className="filters">
        <Input label="Пошук" value={search} onChange={setSearch} placeholder="Назва або категорія" />
        <Select label="Категорія" value={category} onChange={setCategory} options={categoryOptions} />
        <Input label="Ціна від" type="number" value={minPrice} onChange={setMinPrice} placeholder="0" />
        <Input label="Ціна до" type="number" value={maxPrice} onChange={setMaxPrice} placeholder="1000" />
        <SecondaryButton onClick={reset}>Скинути</SecondaryButton>
      </div>
      <p className="found">Знайдено: {filtered.length}</p>
      <div className="cards">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {filtered.length === 0 && <p>Нічого не знайдено</p>}
    </section>
  );
}

export default Catalog;
