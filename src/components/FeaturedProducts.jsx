import { useState } from 'react';
import ProductCard from './ProductCard';
import PrimaryButton from './PrimaryButton';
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
          <PrimaryButton onClick={() => setCount(count + 3)}>Показати ще</PrimaryButton>
        </div>
      )}
    </section>
  );
}

export default FeaturedProducts;
