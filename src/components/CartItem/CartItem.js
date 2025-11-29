import { useCart } from '../../context/CartContext';
import './CartItem.css';

const CartItem = ({ id, name, price, quantity, image }) => {
  const { removeItem } = useCart();

  return (
    <div className="cart-item">
      <img src={image} alt={name} className="cart-item-image" />
      <div className="cart-item-info">
        <h3 className="cart-item-name">{name}</h3>
        <p className="cart-item-quantity">Cantidad: {quantity}</p>
      </div>
      <div className="cart-item-pricing">
        <p className="cart-item-price">${price.toLocaleString('es-AR')}</p>
        <p className="cart-item-subtotal">
          Subtotal: ${(price * quantity).toLocaleString('es-AR')}
        </p>
      </div>
      <button 
        className="cart-item-remove" 
        onClick={() => removeItem(id)}
      >
        ✕
      </button>
    </div>
  );
};

export default CartItem;