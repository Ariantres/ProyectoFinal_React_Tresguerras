import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import CartItem from '../CartItem/CartItem';
import './Cart.css';

const Cart = () => {
  const { cart, clear, getTotalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container">
        <div className="empty-message">
          <h2>Tu carrito está vacío</h2>
          <p>Agrega productos para comenzar tu compra</p>
          <Link to="/" className="cart-empty-button">
            Ver productos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 className="cart-title">Mi Carrito</h2>
      
      <div className="cart-items">
        {cart.map(item => (
          <CartItem key={item.id} {...item} />
        ))}
      </div>

      <div className="cart-summary">
        <div className="cart-total">
          <h3>Total:</h3>
          <h3>${getTotalPrice().toLocaleString('es-AR')}</h3>
        </div>
        
        <div className="cart-actions">
          <button className="cart-clear-button" onClick={clear}>
            Vaciar carrito
          </button>
          <Link to="/checkout" className="cart-checkout-button">
            Finalizar compra
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;