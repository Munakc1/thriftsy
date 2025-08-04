// pages/index.js
import axios from 'axios';
import { useEffect, useState } from 'react';

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h1>ThriftSy Products</h1>
      {products.map((p, i) => (
        <div key={i}>{p.name} - Rs.{p.price}</div>
      ))}
    </div>
  );
}
