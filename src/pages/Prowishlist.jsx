import React from 'react'

import { Link } from 'react-router-dom'
import { FaHeart } from "react-icons/fa";

function Prowishlist() {
  return (
    <>
    <div className='sm:px-20 flex flex-col px-3  sm:flex sm:flex-row  sm:gap-10 gap-5   sm:py-28' >
      <div className=' sm:w-[60vh]    sm:h-[62vh] border border-customBg flex flex-col ' >
        <div className='h-[20vh] flex items-center px-8 border gap-4 border-b-customBg ' >
          <img src="testi-1.jpg" className='border-dashed border-2 rounded-full border-customBg' alt="" />
          <div className='flex flex-col gap-2 '>
            <h1 className='text-2xl font-bold' >Sameer</h1>
            <label className='text-gray-500  ' > joined june 22/2024 </label>
          </div>
        </div>
        <Link to='/order' > <button className='w-full border border-b-customBg h-[8vh] text-lg justify-start flex items-center px-7 text-gray-600 ' > Orders </button></Link>
        <Link to='/profile' ><button className='w-full border border-b-customBg h-[8vh] text-lg justify-start flex items-center px-7  text-gray-600 ' > Profile </button></Link>
        <Link to='/address' ><button className='w-full border border-b-customBg h-[8vh] text-lg justify-start flex items-center px-7  text-gray-600' > Address </button></Link>
        <Link to='/pro-wishlist' ><button className='w-full border border-b-customBg h-[8vh] text-lg justify-start flex items-center px-7  bg-customBg text-white' > Wishlist </button></Link>
        <button className='w-full border border-b-customBg h-[8vh] text-lg justify-start flex items-center px-7  text-gray-600' > Change password </button>
        <button className='w-full border border-b-customBg h-[8vh] text-lg justify-start flex items-center px-7  text-gray-600' > Sign out </button>
      </div>
      <div className='w-full gap-5 flex flex-col' >
        <h1 className='text-xl font-semibold' >Wishlist</h1>
        <hr className='border-t border-customBg w-full' />
        <div className='flex  justify-between' >
        <h1 className='text-xl font-semibold text-gray-500' >My wishlist :</h1>
        <span className='text-xl font-semibold text-gray-500'  >3 items </span>
        </div>
        
        <hr className='border-t border-customBg w-full' />
        <div   className='sm:flex sm:flex-row  flex flex-col  items-center justify-between '>
          <div className='flex   flex-row items-center mt-0 ' >
            <img src="/p-1.jpg" className='h-[20vh] '  alt="" />
            <span className='font-semibold font-roboto ' >Candy nut chocolate</span>
          </div>
          <div className='flex flex-row justify-between sm:w-[50vh] w-full ' >
          <div className='flex  flex-col' >
            <label htmlFor="" className='underline py-1 hover:text-customBg transition-all ease-in duration-200 ' >Buy Now</label>
            <label htmlFor="" className='underline py-1 hover:text-customBg transition-all ease-in duration-200 ' >Add to Cart</label>
          </div  >
          <div className='flex flex-col items-center' >

            <span className='text-xl font-bold py-1 ' >₹25.00</span>
            <FaHeart className='text-rose-500'  />
          </div>
          </div>
        </div>
        <hr className='border-t border-customBg w-full' />
        <div   className='sm:flex sm:flex-row  flex flex-col items-center justify-between '>
          <div className='flex flex-row items-center mt-0 ' >
            <img src="/p-7.jpg" className='h-[20vh] '  alt="" />
            <span className='font-semibold font-roboto ' >Raisin Toast</span>
          </div>
          <div className='flex flex-row justify-between sm:w-[50vh] w-full ' >
          <div className='flex  flex-col' >
            <label htmlFor="" className='underline py-1 hover:text-customBg transition-all ease-in duration-200 ' >Buy Now</label>
            <label htmlFor="" className='underline py-1 hover:text-customBg transition-all ease-in duration-200 ' >Add to Cart</label>
          </div  >
          <div className='flex flex-col items-center' >

            <span className='text-xl font-bold py-1 ' >₹35.00</span>
            <FaHeart className='text-rose-500'  />
          </div>
          </div>
        </div>
        <hr className='border-t border-customBg w-full' />
        <div   className='sm:flex sm:flex-row  flex flex-col items-center justify-between '>
          <div className='flex flex-row items-center mt-0 ' >
            <img src="/p-9.jpg" className='h-[20vh] '  alt="" />
            <span className='font-semibold font-roboto ' >Fresh Bread</span>
          </div>
          <div className='flex flex-row justify-between sm:w-[50vh]  w-full ' >
          <div className='flex  flex-col' >
            <label htmlFor="" className='underline py-1 hover:text-customBg transition-all ease-in duration-200 ' >Buy Now</label>
            <label htmlFor="" className='underline py-1 hover:text-customBg transition-all ease-in duration-200 ' >Add to Cart</label>
          </div  >
          <div className='flex flex-col items-center' >

            <span className='text-xl font-bold py-1 ' >₹55.00</span>
            <FaHeart className='text-rose-500'  />
          </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Prowishlist
