import { useParams } from 'react-router-dom';
import PrimaryButton from './PrimaryButton';
import SecondaryButton from './SecondaryButton';
import { products } from '../data/products';

function Item() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <section className="item-missing">
        <h2>Товар не знайдено</h2>
        <PrimaryButton to="/catalog">До каталогу</PrimaryButton>
      </section>
    );
  }

  return (
    <section className="item">
      <div className="item-img" style={{ background: product.color }}>
        {product.image ? (
          <img src={product.image} alt={product.title} />
        ) : (
          <div className="no-photo no-photo-big">чай</div>
        )}
      </div>

      <div className="item-info">
        <span className="chip">{product.category}</span>
        <h2>{product.title}</h2>
        <p className="item-price">{product.price} грн</p>
        <div className="item-buttons">
          <SecondaryButton to="/catalog">Назад до каталогу</SecondaryButton>
        </div>
      </div>
    </section>
  );
}

export default Item;
