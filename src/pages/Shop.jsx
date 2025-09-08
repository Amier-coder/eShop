
import React from 'react'
import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import { useSelector } from 'react-redux'
import ProductCard from '../components/ProductCard'

function Shop() {
  const products = useSelector(state => state.product)

  return (
    <>
      <Navbar />
      <div>
        <div className="mx-auto py-12 px-4 md:px-16 lg:px-24">
          <h2 className="text-2xl font-bold mb-6 text-center">Shop</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer">
            {products?.products?.length > 0 ? (
              products.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <p className="text-center col-span-full">No products available</p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Shop
