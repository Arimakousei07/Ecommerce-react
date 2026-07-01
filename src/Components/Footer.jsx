import React from 'react'
import { NavLink } from 'react-router'

function Footer() {
  return (
    <div className='flex justify-between px-10 py-13 bg-black'>
        <p className="text-white">Copyright © 2023 - MasterIT Store</p>
        <div className='flex gap-2'>
            <NavLink to="./" className="text-white">Home</NavLink>
            <NavLink to="./contact" className="text-white">Contact us</NavLink>
            <NavLink to="./about" className="text-white">About us</NavLink>
            <NavLink to="" className="text-white">Term and conditional</NavLink>
        </div>
    </div>
  )
}

export default Footer