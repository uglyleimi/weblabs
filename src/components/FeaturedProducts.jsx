import { useState } from 'react';
import ProductCard from './ProductCard';
import { products } from '../data/products';

function FeaturedProducts() {
  const [count, setCount] = useState(3);

  return (
    <section className="featured">
      <h2>Вам може сподобатись</h2>
      <div className="cards">
        {products.slice(0, count).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {count < products.length && (
        <div className="center">
          <button className="btn btn-green" type="button" onClick={() => setCount(count + 3)}>Показати ще</button>
        </div>
      )}
    </section>
  );
}

export default FeaturedProducts;
