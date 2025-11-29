import { useState } from 'react';
import './ItemCount.css';

const ItemCount = ({ stock, initial = 1, onAdd }) => {
  const [count, setCount] = useState(initial);

  const handleIncrement = () => {
    if (count < stock) {
      setCount(count + 1);
    }
  };

  const handleDecrement = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };

  const handleAdd = () => {
    if (stock > 0) {
      onAdd(count);
    }
  };

  return (
    <div className="item-count">
      <div className="item-count-controls">
        <button 
          className="item-count-button" 
          onClick={handleDecrement}
          disabled={count <= 1}
        >
          -
        </button>
        <span className="item-count-value">{count}</span>
        <button 
          className="item-count-button" 
          onClick={handleIncrement}
          disabled={count >= stock}
        >
          +
        </button>
      </div>
      <button 
        className="item-count-add" 
        onClick={handleAdd}
        disabled={stock === 0}
      >
        {stock === 0 ? 'Sin stock' : 'Agregar al carrito'}
      </button>
    </div>
  );
};

export default ItemCount;