import React, { useEffect, useState } from 'react'
import Cart from './Cart';
import { Link } from 'react-router';

function Product() {
  const [products, setProducts] = useState([]);
    useEffect(() => {
      const fetchData = async () => {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
      };
      fetchData();
    }, []);
  return (
    <div to='/'>
      <div className='text-center py-10 text-3xl'>ALL PRODUCTS</div>
      <div className=" w-11/12 m-auto md:w-170 lg:w-5xl py-10">
        <div className=" gap-5 items-center grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  hover:shadow-gray-300">
          {products.map((item) => (
            <Link to={`/ProductDetail/${item.id}`}>
            <Cart data={item}></Cart>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Product