import React from 'react'

function Cart({data}) {
    const {image, title, price} = data;
    console.log(data)
    return (
        <>
            <div className="border border-gray-400 rounded-md sm:h-80 p-5 hover:shadow-xl">
              <figure className="h-60 p-5">
                <img
                  src={image}
                  alt=""
                  className="w-full h-full hover:scale-105 transition-all"
                />
              </figure>
              <p className="mt-2 text-sm truncate">{title}</p>
              <p>${price}</p>
            </div>
        </>
    )
}

export default Cart
