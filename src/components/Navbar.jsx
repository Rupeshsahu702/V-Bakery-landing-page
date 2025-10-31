// Navbar.js
import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { CiMail } from "react-icons/ci";
import { IoCallOutline } from "react-icons/io5";
import { IoPersonOutline } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
import { FiShoppingBag } from "react-icons/fi";
import { CiSearch } from "react-icons/ci";

const Navbar = () => {
  const [isMobile, setIsMobile] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobile(!isMobile);
  };

  return (
    <>
    <div className='w-full h-10  sm:h-[7vh] bg-customBg   flex justify-between px-2  sm:px-24 '  >
        <div className='flex  items-center justify-center gap-8 ' >
            <span className='items-center flex text-white text-md font-roboto gap-2 hover:text-slate-200 cursor-pointer ' > <CiMail className='sm:text-xl  text-sm ' /> tvscakes@gmail.com </span>
            <span className='items-center flex  text-white text-md font-roboto gap-2  hover:text-slate-200 cursor-pointer' > <IoCallOutline className='sm:text-xl text-sm '/> +91-8839155976 </span>
        </div>
        <div className='sm:flex gap-8 hidden sm:block    ' >
            <span className='items-center sm:flex text-white text-md font-roboto gap-2   hover:text-slate-200 cursor-pointer'>
            <IoPersonOutline className='text-xl'  />
            Account
            </span>
            <span className='items-center flex text-white text-md font-roboto gap-2  hover:text-slate-200 cursor-pointer'>
            <CiHeart className='text-xl'/>
            Wishlist
            </span>
            <span className='items-center flex text-white text-md font-roboto gap-2 hover:text-slate-200 cursor-pointer'>
            <FiShoppingBag className='text-xl'/>
            My Cart
            </span>
        </div>
    </div>
    <nav className="flex items-center justify-between  sm:h-[14vh] w-full px-3 sm:px-28 py-3 bg-white  text-black">
      <ul className={`md:flex md:items-center md:space-x-6 ${isMobile ? 'block' : 'hidden'} md:block`}>
       
       <li className="my-4 md:my-0">
          <a href="/" className="hover:text-customBg transition-all ease-in duration-200 text-sm font-semibold">HOME</a>
        </li>
        <li className="my-4 md:my-0">
          <a href="/about" className="hover:text-customBg  transition-all ease-in duration-200 text-sm font-semibold ">ABOUT US </a>
        </li>
        <li className="my-4 md:my-0">
          <a href="/cake" className="hover:text-customBg transition-all ease-in duration-200 text-sm font-semibold ">CAKE</a>
        </li>
        <li className="my-4 md:my-0">
          <a href="/cake" className="hover:text-customBg transition-all ease-in duration-200 text-sm font-semibold ">COLLECTION</a>
        </li>
        <li className="my-4 md:my-0">
          <a href="/contact" className="hover:text-customBg transition-all ease-in duration-200 text-sm font-semibold ">BLOGS</a>
        </li>
      </ul>
      <div className='  sm:h-[23vh] sm:w-[23vh] h-[10vh] w-[10vh]   relative ' >
        <img src="bakerylogo.png" alt="" />
      </div>
      <ul className={`md:flex  bg-white md:items-center md:space-x-6 ${isMobile ? 'block' : 'hidden'} md:block`}>
       
       <li className="my-4 md:my-0">
          <a href="/" className="hover:text-customBg transition-all ease-in duration-200  text-sm font-semibold">WORKSHOP</a>
        </li>
        <li className="my-4 md:my-0">
          <a href="/about" className="hover:text-customBg transition-all ease-in duration-200 text-sm font-semibold ">CONTACT US </a>
        </li>
        <div className='bg-gray-200 hidden sm:block  sm:h-[7vh] sm:flex ' >
        <input type="text" className='bg-gray-200 outline-none  p-4 ' placeholder='search'    />
        <button className=' p-4' > <CiSearch  className='' />  </button>
        </div>
      </ul>
      <div className="md:hidden  " onClick={toggleMobileMenu}>
        {isMobile ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
      </div>
    </nav>
    </>
  );
};

export default Navbar;
