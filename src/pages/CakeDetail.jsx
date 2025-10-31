import React from 'react'
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import { FaStar } from "react-icons/fa";
import { FaCalendar } from "react-icons/fa";
import Dropdown from 'react-bootstrap/Dropdown'
import DropdownButton from 'react-bootstrap/DropdownButton';
import { FaCakeCandles } from "react-icons/fa6";
import { FaMessage } from "react-icons/fa6";
import Counter from '../components/Counter';
import { FaRegHeart } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa6";
import { TiSocialPinterest } from "react-icons/ti";

import { FaRegStar } from "react-icons/fa";

const CakeDetail = () => {
  return (
    <>
      <Navbar />
      <div className='bg-customgray  sm:flex    sm:px-24  sm:py-28  sm:gap-16  ' >
        <div>
          <Carousel className=' sm:w-[80vh]  text-center  border-customBg  ' >
            <div>
              <img src="/p-3.jpg" />
            </div>
            <div>
              <img src="/p-2.jpg" />

            </div>
            <div>
              <img src="/p-4.jpg" />

            </div>
          </Carousel>

        </div>
        <div className='gap-5 flex flex-col' >
          <div className='flex items-center  ' >
            <FaStar className='text-orange-500' />
            <FaStar className='text-orange-500' />
            <FaStar className='text-orange-500' />
            <FaStar className='text-orange-500' />
            <FaStar className='text-orange-500' />
            <p className='text-lg text-gray-500 ml-2 ' >(Customer Reviews)</p>
          </div>
          <h1 className='text-3xl font-bold  mt-' >Bakery doughnuts</h1>
          <div className='flex gap-2  ' >
            <p className='text-xl text-customBg font-bold' >₹21,00</p>
            <p className='text-xl text-gray-600 font-bold  ' >₹23,00</p>
            <hr className='border-t-2 border-gray-600 w-[8vh] absolute  ml-20  mt-4  ' />
            <span className='h-7 w-14 text-center font-semibold bg-gray-900 text-white' >-16%</span>
          </div>
          <div className='' >
            <label className='text-lg font-semibold' > Availability :  <span className='text-md text-green-700' >In stock  ✓ </span>    </label>
          </div>
          <div className='flex gap-7 ' > <span className='flex flex-row items-center text-lg font-semibold ' ><FaCalendar className='mr-2' /> Flavours: </span>
            <select id="dropdown" className='h-[7vh] px-3  w-[21vh] border border-customBg bg-customgray text-gray-600 ' name="options">
              <option value=""> Select</option>
              <option value="option1">Chocolate</option>
              <option value="option2">Vanilla</option>
              <option value="option3">Strawberry</option>
              <option value="option3">Butter scotch</option>
            </select>
          </div>
          <div>
            <label className='flex items-center text-lg font-semibold '  > <span><FaCakeCandles className='mr-2' /></span> Cake weight </label>
            <div className='mt-3 flex  gap-3 ' >
              <span className='h-[5vh] flex items-center justify-center  w-[11vh] cursor-pointer hover:border-black border bg-white ' >[1/2] KG</span>
              <span className='h-[5vh] flex items-center justify-center  w-[11vh] cursor-pointer hover:border-black border bg-white ' >1 KG</span>
              <span className='h-[5vh] flex items-center justify-center  w-[11vh] cursor-pointer hover:border-black border bg-white ' >2 KG</span>
              <span className='h-[5vh] flex items-center justify-center  w-[11vh] cursor-pointer hover:border-black border bg-white ' >3 KG</span>
            </div>
          </div>
          <div className='flex gap-4' >
            <span className='flex flex-row items-center text-lg font-semibold ' ><FaCalendar className='mr-2' /> Delievery Date: </span>
            <input type="date" id="date" className='h-[7vh] px-3 border border-customBg bg-customgray  w-[20vh] ' name="date"></input>
          </div>
          <div>
            <label className='flex items-center text-lg font-semibold '  > <span></span> Cake weight </label>
            <div className='mt-3 flex  flex-wrap gap-2 ' >
              <span className='h-[5vh] flex items-center justify-center text-gray-500  w-[16vh] cursor-pointer hover:border-black border bg-white ' > 10am-12pm </span>
              <span className='h-[5vh] flex items-center justify-center text-gray-500  w-[16vh] cursor-pointer hover:border-black border bg-white ' > 12pm-2pm </span>
              <span className='h-[5vh] flex items-center justify-center text-gray-500  w-[16vh] cursor-pointer hover:border-black border bg-white ' > 2pm-4pm </span>
              <span className='h-[5vh] flex items-center justify-center text-gray-500  w-[16vh] cursor-pointer hover:border-black border bg-white ' > 4pm-6pm </span>
              <span className='h-[5vh] flex items-center justify-center text-gray-500  w-[16vh] cursor-pointer hover:border-black border bg-white ' > 6pm-8pm </span>
            </div>
          </div>
          <div className='flex flex-col gap-2' >
            <label htmlFor="" className=' text-green-800 flex  text-lg gap-3 ' >

              <span className='h-[4vh] bg-green-800 w-[6vh] items-center justify-center  flex flex-row ' ><FaMessage className='text-white' /></span>
              Message in Cake
            </label>
            <input type="text" className='h-[5vh] w-full px-3 border border-customBg ' placeholder='Ex: Happy birthday mumma' />
          </div>
          <div className='flex flex-row gap-4 items-center '   >
            <label className='text-lg font-semibold' >  Quantity: </label>
            <Counter />
          </div>
          <div className='gap-5 flex flex-row' >
            <button className=' h-[7vh]  w-[50vh]  text-lg font-semibold  bg-customgray border border-customBg hover:text-white hover:bg-customBg transition-all ease-in duration-300  ' >  ADD TO CART</button>
            <button className=' h-[7vh]  w-[50vh]  text-lg font-semibold  bg-gray-900  text-white hover:bg-customBg transition-all ease-in duration-300  '>  ADD TO CART</button>
          </div>
          <label className='flex items-center gap-2 text-lg font-semibold text-gray-500 hover:text-black' > <FaRegHeart />  WISHLIST </label>
          <label className='text-lg flex items-center font-semibold' >  Share :
            <div className='flex gap-2 ml-3 ' >
              <FaFacebookF className='text-blue-800' />
              <FaTwitter className='text-blue-500' />
              <FaTelegram className='text-cyan-500' />
              <TiSocialPinterest className='text-2xl text-red-600 ' />
            </div>
          </label>
        </div>
      </div>
      <div className='flex flex-col  sm:gap-20 justify-between  bg-customgray items-center ' >
        <h1 className='text-4xl font-bold' > Related product</h1>
        <div className='flex grid grid-cols-2 mt-5  sm:grid sm:grid-cols-4 gap-6 ' >
          <div className='sm:h-[55vh]  h-[50vh] w-[20vh]  sm:w-[45vh] bg-white sm:px-9   flex flex-col items-center ' >
            <img src="p-1.jpg" className='sm:scale-125   ' alt="" />
            <div className='flex absolute mt-[37vh] '>
              <FaRegStar className='text-orange-400' />
              <FaRegStar className='text-orange-400' />
              <FaRegStar className='text-orange-400' />
              <FaRegStar className='text-orange-400' />
              <FaRegStar className='text-orange-400' />
            </div>
            <h2 className='absolute mt-[40vh] text-lg font-semibold overflow-hidden ' >Fresh healthy bar</h2>
            <div className='flex flex-row mt-[10vh] gap-3 font-bold items-center justify-center' >
              <p className='text-customBg   text-lg' >₹240</p>
              <hr className="border-t relative  w-12 border-black " />
              <p className='text-gray-500 text-lg absolute ml-12' >₹290</p>
            </div>

          </div>
          <div className='sm:h-[55vh]  h-[50vh] w-[20vh]  sm:w-[45vh] bg-white sm:px-9   flex flex-col items-center ' >
            <img src="p-5.jpg" className='sm:scale-125   ' alt="" />
            <div className='flex absolute mt-[37vh] '>
              <FaRegStar className='text-orange-400' />
              <FaRegStar className='text-orange-400' />
              <FaRegStar className='text-orange-400' />
              <FaRegStar className='text-orange-400' />
              <FaRegStar className='text-orange-400' />
            </div>
            <h2 className='absolute mt-[40vh] text-lg font-semibold overflow-hidden ' >Fresh healthy bar</h2>
            <div className='flex flex-row mt-[10vh] gap-3 font-bold items-center justify-center' >
              <p className='text-customBg   text-lg' >₹240</p>
              <hr className="border-t relative  w-12 border-black " />
              <p className='text-gray-500 text-lg absolute ml-12' >₹290</p>
            </div>

          </div>
          <div className='sm:h-[55vh]  h-[50vh] w-[20vh]  sm:w-[45vh] bg-white sm:px-9 sm:block hidden  flex flex-col items-center ' >
            <img src="p-7.jpg" className='sm:scale-125   ' alt="" />
            <div className='flex absolute mt-[37vh] '>
              <FaRegStar className='text-orange-400' />
              <FaRegStar className='text-orange-400' />
              <FaRegStar className='text-orange-400' />
              <FaRegStar className='text-orange-400' />
              <FaRegStar className='text-orange-400' />
            </div>
            <h2 className='absolute mt-[40vh] text-lg font-semibold overflow-hidden ' >Fresh healthy bar</h2>
            <div className='flex flex-row mt-[10vh] gap-3 font-bold items-center justify-center' >
              <p className='text-customBg   text-lg' >₹240</p>
              <hr className="border-t relative  w-12 border-black " />
              <p className='text-gray-500 text-lg absolute ml-12' >₹290</p>
            </div>

          </div>
          <div className='sm:h-[55vh]  h-[50vh] w-[20vh]  sm:w-[45vh] bg-white sm:px-9  hidden sm:block  flex flex-col items-center ' >
            <img src="p-9.jpg" className='sm:scale-125   ' alt="" />
            <div className='flex absolute mt-[37vh] '>
              <FaRegStar className='text-orange-400' />
              <FaRegStar className='text-orange-400' />
              <FaRegStar className='text-orange-400' />
              <FaRegStar className='text-orange-400' />
              <FaRegStar className='text-orange-400' />
            </div>
            <h2 className='absolute mt-[40vh] text-lg font-semibold overflow-hidden ' >Fresh healthy bar</h2>
            <div className='flex flex-row mt-[10vh] gap-3 font-bold items-center justify-center' >
              <p className='text-customBg   text-lg' >₹240</p>
              <hr className="border-t relative  w-12 border-black " />
              <p className='text-gray-500 text-lg absolute ml-12' >₹290</p>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default CakeDetail