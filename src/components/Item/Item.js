import { Link } from 'react-router-dom';
import './Item.css';

const Item = ({ id, name, price, image, stock }) => {
  return (
    <div className="item-card">
      <img src={image} alt={name} className="item-image" />
      <div className="item-content">
        <h3 className="item-name">{name}</h3>
        <p className="item-price">${price.toLocaleString('es-AR')}</p>
        <p className="item-stock">
          {stock > 0 ? `Stock: ${stock} unidades` : 'Sin stock'}
        </p>
        <Link to={`/item/${id}`} className="item-button">
          Ver detalle
        </Link>
      </div>
    </div>
  );
};

export default Item;