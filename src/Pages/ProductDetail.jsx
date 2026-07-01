import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

function ProductDetail() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [num, setNum] = useState(1);
  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(`https://fakestoreapi.com/PRODUCTS/${id}`);
      const data = await res.json();
      setProducts(data);
    };
    fetchData();
  }, [id]);
  const handleIncrease = (e) => {
    setNum(num + 1);
  };
  const handleDecrease = (e) => {
    // setNum((prevNum) => {
    //   if (prevNum < 2) {
    //     setNum(1);
    //   }
    //   return prevNum - 1;
    // });
    if (num < 2) {
      setNum(1);
    } else setNum(num - 1);
    console.log(num);
  };
  return (
    <div>
      <div>
        <div className="bg-gray-200 py-1.5">
          <div className="w-11/12 lg:w-3/4 m-auto text-sm">
            <Link to="/">Home</Link>
            <i class="fa-solid fa-angle-right"></i>
            <Link to="/Product">Product</Link>
            <i class="fa-solid fa-angle-right"></i>
            <span className="font-medium row-span-2">{products.title}</span>
          </div>
        </div>
        <div className="w-11/12 lg:w-3/4 m-auto mt-7 gap-5 grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2">
          <figure className=" h-full lg:h-10/12 border border-gray-300 hover:shadow-xl rounded-md p-4">
            <img src={products.image} alt="" className="w-1/ h-full m-auto" />
          </figure>
          <div>
            <p className="uppercase">{products.category}</p>
            <p className="text-2xl font-medium">{products.title}</p>
            <p className="font-medium text-2xl mt-2">
              {products.price}$
              {/* <span className="text-xl">
                  <i class="fa-solid fa-dollar-sign"></i>
                </span> */}
            </p>
            <div>
              <div className="flex gap-5 mt-5 mb-3">
                <div className="flex justify-around border border-gray-300 rounded-md py-1.5 px-0.5 w-40">
                  <button
                    type="button"
                    className="cursor-pointer px-2"
                    onClick={handleDecrease}
                  >
                    <i class="fa-solid fa-minus"></i>
                  </button>
                  <p className="text-xl ">{num}</p>
                  <button
                    type="button"
                    className="px-2 cursor-pointer"
                    onClick={handleIncrease}
                  >
                    <i class="fa-solid fa-plus"></i>
                  </button>
                </div>
                <button
                  type="button"
                  className=" px-6 rounded-md border border-green-500 bg-green-500 font-medium text-gray-100 cursor-pointer hover:bg-green-600 transition-all"
                >
                  Add to cart
                </button>
              </div>
              <hr className="text-gray-300" />
              <p className="mt-5 mb-10 text-sm text-gray-500">
                {products.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
