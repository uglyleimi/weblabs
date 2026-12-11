import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import Input from './Input';
import Select from './Select';
import SecondaryButton from './SecondaryButton';
import Loader from './Loader';
import { getProducts, getCategories } from '../api/api';

function Catalog() {

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setError('Не вдалося завантажити категорії'));
  }, []);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError('');

    const timer = setTimeout(() => {
      getProducts({ search, category, minPrice, maxPrice })
        .then((data) => {
          if (!ignore) setProducts(data);
        })
        .catch(() => {
          if (!ignore) setError('Не вдалося завантажити товари');
        })
        .finally(() => {
          if (!ignore) setLoading(false);
        });
    }, 300);

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [search, category, minPrice, maxPrice]);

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

      {error && <p className="error">{error}</p>}

      {loading ? (
        <Loader />
      ) : (
        <>
          <p className="found">Знайдено: {products.length}</p>
          <div className="cards">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {products.length === 0 && !error && <p>Нічого не знайдено</p>}
        </>
      )}
    </section>
  );
}

export default Catalog;