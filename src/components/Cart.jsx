import { useSelector, useDispatch } from 'react-redux';
import PrimaryButton from './PrimaryButton';
import SecondaryButton from './SecondaryButton';
import { addToCart, decreaseQuantity, removeFromCart, clearCart } from '../store/actions';

function Cart() {

  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <section className="item-missing">
        <h2>Кошик порожній</h2>
        <PrimaryButton to="/catalog">Перейти до каталогу</PrimaryButton>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <h2>Кошик</h2>

      <div className="cart-list">
        {items.map((item) => (
          <article className="cart-item" key={item.id}>
            <div className="cart-img" style={{ background: item.color }}>
              {item.image ? <img src={item.image} alt={item.title} /> : <span>🍵</span>}
            </div>

            <div className="cart-info">
              <h3>{item.title}</h3>
              <small>{item.category}</small>
              <b>{item.price} грн</b>
            </div>

            <div className="cart-qty">
              <SecondaryButton onClick={() => dispatch(decreaseQuantity(item.id))}>−</SecondaryButton>
              <span>{item.quantity}</span>
              <SecondaryButton onClick={() => dispatch(addToCart(item))}>+</SecondaryButton>
            </div>

            <div className="cart-sum">{item.price * item.quantity} грн</div>

            <SecondaryButton onClick={() => dispatch(removeFromCart(item.id))}>Видалити</SecondaryButton>
          </article>
        ))}
      </div>

      <div className="cart-footer">
        <SecondaryButton onClick={() => dispatch(clearCart())}>Очистити кошик</SecondaryButton>
        <p className="cart-total">Разом: <b>{total} грн</b></p>
      </div>
    </section>
  );
}

export default Cart;