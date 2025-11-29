import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import ItemCount from '../ItemCount/ItemCount';
import './ItemDetail.css';

const ItemDetail = ({ id, name, price, image, description, stock, category }) => {
  const [quantityAdded, setQuantityAdded] = useState(0);
  const { addItem } = useCart();

  const handleOnAdd = (quantity) => {
    setQuantityAdded(quantity);
    addItem({ id, name, price, image }, quantity);
  };

  return (
    <div className="item-detail">
      <div className="item-detail-image-container">
        <img src={image} alt={name} className="item-detail-image" />
      </div>
      <div className="item-detail-info">
        <span className="item-detail-category">{category}</span>
        <h2 className="item-detail-name">{name}</h2>
        <p className="item-detail-description">{description}</p>
        <p className="item-detail-price">${price.toLocaleString('es-AR')}</p>
        <p className="item-detail-stock">
          {stock > 0 ? `Stock disponible: ${stock} unidades` : 'Sin stock'}
        </p>

        {quantityAdded > 0 ? (
          <div className="item-detail-actions">
            <Link to="/cart" className="item-detail-button">
              Ir al carrito
            </Link>
            <Link to="/" className="item-detail-button-secondary">
              Seguir comprando
            </Link>
          </div>
        ) : (
          <ItemCount stock={stock} onAdd={handleOnAdd} />
        )}
      </div>
    </div>
  );
};

export default ItemDetail;