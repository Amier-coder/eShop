import { Categories, mockData } from "../assets/mockData";
import HeroImage from "../assets/Images/clothes-1839935_1280.jpg";
import InfoSection from "./InfoSection";
import CategorySection from "./CategorySection";
import { setProducts } from "../redux/productSlice";
import { useDispatch, useSelector } from "react-redux";
import React, { useEffect } from "react";
import ProductCard from "./ProductCard";

function Hero() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products); 

  useEffect(() => {
    dispatch(setProducts(mockData));
  }, [dispatch]);

  return (
    <>
      <div className="bg-white mt-2 px-4 md:px-16 lg:px-24">
        <div className="container mx-auto py-4 flex flex-col md:flex-row space-x-2">
          <div className="w-full md:w-3/12">
            <div className="bg-red-600 text-white text-xs font-bold px-2 py-2.5">
              SHOP BY CATEGORIES
            </div>
            <ul className="space-y-2 bg-gray-100 p-3 border">
              {Categories.map((category, index) => (
                <li
                  key={index}
                  className="flex items-center text-sm font-medium py-2"
                >
                  <div className="w-2 h-2 border border-red-500 rounded-full mr-2"></div>
                  {category}
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full md:w-9/12 mt-8 md:mt-0 h-96 relative">
            <img src={HeroImage} alt="Hero Banner" className="h-[400px] w-full"/>
            <div className="absolute top-16 left-8">
              <p className="text-white mb-4">Enjoy Your Shopping</p>
              <h2 className="text-3xl text-white font-bold">WELCOME TO E-SHOP</h2>
              <p className="text-xl mt-2.5 font-bold text-white">
                MILLIONS+ PRODUCTS
              </p>
              <button className="bg-red-600 px-8 py-1.5 text-white mt-4 hover:bg-red-700 transform transition-transform duration-300 hover:scale-105">
                SHOP NOW
              </button>
            </div>
          </div>
        </div>

        <InfoSection />
        <CategorySection />

        <div className="container mx-auto py-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Top Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer">
            {products.products.slice(0, 5).map((product) => (
              <ProductCard key={product.id} product={product} /> 
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
