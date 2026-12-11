import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import PrimaryButton from './PrimaryButton';
import SecondaryButton from './SecondaryButton';
import Loader from './Loader';
import { getProduct } from '../api/api';
import { addToCart } from '../store/actions';

function Item() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    setLoading(true);

    getProduct(id)
      .then((data) => {
        if (!ignore) setProduct(data);
      })
      .catch(() => {
        if (!ignore) setProduct(null);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  useEffect(() => {
    document.title = product ? product.title : 'Tea Time';
  }, [product]);

  if (loading) return <Loader />;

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
          <div className="no-photo no-photo-big">🍵</div>
        )}
      </div>

      <div className="item-info">
        <span className="chip">{product.category}</span>
        <h2>{product.title}</h2>
        <p className="item-price">{product.price} грн</p>

        <div className="item-buttons">
          <PrimaryButton onClick={() => dispatch(addToCart(product))}>Додати в кошик</PrimaryButton>
          <SecondaryButton to="/catalog">Назад до каталогу</SecondaryButton>
        </div>
      </div>
    </section>
  );
}

export default Item;