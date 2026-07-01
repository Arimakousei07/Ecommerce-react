import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import Cart from "./Cart";

function Home() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://fakestoreapi.com/products?limit=8");
      const data = await res.json();
      setProducts(data);
    };
    fetchData();
  }, []);
  return (
    <div>
      <div className="py-75 text-center mb-5 bg-orange-300">
        <p className="font-bold text-xl mb-5">New Collection</p>
        <p className="font-bold text-4xl mb-5">Luxury Without Labels</p>
        <p className="mb-5">Explore new-in product and best sellers</p>
        <button className="p-3 px-6 bg-orange-600 rounded-xl hover:bg-orange-800 transition-all">
          View Collection
        </button>
      </div>
      <div>
        <p className="text-center mt-20 mb-4 text-2xl font-bold">
          Best Sellers
        </p>
        <p className="text-center text-gray-700 mb-5">
          Explore our best seller products
        </p>
      </div>
      <div className=" w-150 m-auto md:w-170 lg:w-5xl py-10">
        <div className=" gap-5 items-center grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 ">
          {products.map((item) => (
            <Cart data={item}></Cart>
          ))}
        </div>
      </div>
      <div className="text-center pt-3 pb-20">
        <Link to="/Product" className="bg-white border border-black border-2 py-2.5 px-10 rounded-md font-bold hover:bg-black hover:text-white transition-all">
          Explore more
        </Link>
      </div>
    </div>
  );
}

export default Home;
