import React from 'react'

function InfoSection() {
  return (
    <>
      <div className='bg-white pb-8 pt-12'>
        <div className='container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4'>
        <div className='flex flex-col items-center text-center p-4 border rounded-lg shadow-md transform transition-transform duration-300 hover:scale-105'>
            <i className="fa-solid fa-truck-fast text-3xl text-red-600"></i>
            <h3 className='font-bold'>Free Shipping</h3>
            <p>Get your orders delivered with no extra cost</p>
        </div>
         <div className='flex flex-col items-center text-center p-4 border rounded-lg shadow-md transform transition-transform duration-300 hover:scale-105'>
            <i className="fa-solid fa-headset text-3xl text-red-600"></i>
            <h3 className='font-bold'>Support 24/7</h3>
            <p>We are here to assist you anytime</p>
        </div>
         <div className='flex flex-col items-center text-center p-4 border rounded-lg shadow-md transform transition-transform duration-300 hover:scale-105'>
            <i className="fa-solid fa-money-bill-wave text-3xl text-red-600"></i>
            <h3 className='font-bold'>100% Money Back</h3>
            <p>Full refund if you are not satisfied</p>
        </div>
         <div className='flex flex-col items-center text-center p-4 border rounded-lg shadow-md transform transition-transform duration-300 hover:scale-105'>
            <i className="fa-solid fa-lock text-3xl text-red-600"></i>
            <h3 className='font-bold'>Payment Secure</h3>
            <p>Your payment information is safe with us</p>
        </div>
         <div className='flex flex-col items-center text-center p-4 border rounded-lg shadow-md transform transition-transform duration-300 hover:scale-105 cursor-pointer'>
            <i className="fa-solid fa-tag text-3xl text-red-600"></i>
            <h3 className='font-bold'>Discount</h3>
            <p>Enjoy the best prices on our products</p>
        </div>
        </div>
      </div>
    </>
  )
}

export default InfoSection
