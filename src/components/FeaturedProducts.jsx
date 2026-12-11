import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import PrimaryButton from './PrimaryButton';
import Loader from './Loader';
import { getProducts } from '../api/api';

function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(3);

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="featured">
      <h2>Вам може сподобатись</h2>

      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="cards">
            {products.slice(0, count).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {count < products.length && (
            <div className="center">
              <PrimaryButton onClick={() => setCount(count + 3)}>Показати ще</PrimaryButton>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default FeaturedProducts;