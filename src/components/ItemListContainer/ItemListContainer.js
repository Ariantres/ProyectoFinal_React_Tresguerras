import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../firebase/config';
import ItemList from '../ItemList/ItemList';
import './ItemListContainer.css';

const ItemListContainer = ({ greeting }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { categoryId } = useParams();

  useEffect(() => {
    setLoading(true);
    
    const productsRef = collection(db, 'products');
    const q = categoryId 
      ? query(productsRef, where('category', '==', categoryId))
      : productsRef;

    getDocs(q)
      .then(snapshot => {
        const productsData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setProducts(productsData);
      })
      .catch(error => {
        console.error('Error al cargar productos:', error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [categoryId]);

  if (loading) {
    return (
      <div className="container">
        <div className="loader">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 className="item-list-title">
        {categoryId ? `Categoría: ${categoryId}` : greeting}
      </h2>
      {products.length > 0 ? (
        <ItemList products={products} />
      ) : (
        <div className="empty-message">
          <h2>No hay productos disponibles</h2>
          <p>Intenta con otra categoría</p>
        </div>
      )}
    </div>
  );
};

export default ItemListContainer;