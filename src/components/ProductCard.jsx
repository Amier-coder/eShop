import React from 'react'
import { addToCart } from '../redux/cartSlice'
import { useDispatch } from 'react-redux'

function ProductCard({ product }) {  
  return (
    <div className="bg-white p-4 shadow rounded relative border transform transition-transform duration-300 hover:scale-105">
      <img src={product.image} alt={product.name} className="w-full h-48 object-contain mb-4" />
      <h3 className="text-lg font-semibold">{product.name}</h3>
      <p className="text-gray-500">${product.price}</p>

      <div className="flex items-center mt-2">
        <i className="fa-solid fa-star text-yellow-500"></i>
        <i className="fa-solid fa-star text-yellow-500"></i>
        <i className="fa-solid fa-star text-yellow-500"></i>
        <i className="fa-solid fa-star text-yellow-500"></i>
      </div>

      <div 
        className="absolute bottom-4 right-2 flex items-center justify-center w-8 h-8 bg-red-600 group text-white text-sm rounded-full hover:w-32 hover:bg-red-700 transition-all duration-100 cursor-pointer">
        <span className="group-hover:hidden">+</span>
        <span className="hidden group-hover:block">Add to cart</span>
      </div>
    </div>
  )
}

export default ProductCard
