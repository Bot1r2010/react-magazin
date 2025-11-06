import React, { useEffect, useState } from 'react';
import ProductList from './components/ProductList';

const App = () => {
  const [product, setProduct] = useState([]);

  useEffect(() => {
    const api = 'https://dummyjson.com/products';
    fetch(api)
      .then((res) => res.json())
      .then((data) => setProduct(data.products));
  }, []);

  return (
    <div>
      <ProductList product={product} />
    </div>
  );
};

export default App;
