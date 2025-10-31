import React from 'react'
import CheckboxComponent from '../components/CheckboxComponent'
import { motion } from 'framer-motion';

import { FaRegStar } from "react-icons/fa";
import Navbar from '../components/Navbar';
const Cakes = () => {
    return (

        <>
          <Navbar />
            <div className='bg-customgray   sm:flex sm:flex-row  sm:gap-8  sm:pt-24  sm:px-20  ' >
                <div className='flex flex-col ' >
                    <div className=' flex flex-col  gap-y-2  w-[40vh]  h-[35vh]' >
                        <h2 className='text-lg font-bold' >Shop by Types</h2>
                        <div className='overflow-y-scroll gap-y-2 flex flex-col ' >
                            <div className='flex flex-row justify-between ' >
                                <label className='gap-3 items-center flex '  ><input type="checkbox" className='form-checkbox h-4 w-4 text-black border-gray-300    ' />  <span className='text-gray-500  ' >Pastries</span></label>
                                <span className=' text-gray-500' >(12)</span>
                            </div>
                            <div className='flex flex-row justify-between ' >
                                <label className='gap-3 items-center flex '  ><input type="checkbox" className='form-checkbox h-4 w-4 text-black border-gray-300    ' />  <span className='text-gray-500  ' >Black current cake</span></label>
                                <span className=' text-gray-500' >(12)</span>
                            </div>
                            <div className='flex flex-row justify-between ' >
                                <label className='gap-3 items-center flex '  ><input type="checkbox" className='form-checkbox h-4 w-4 text-black border-gray-300    ' />  <span className='text-gray-500  ' >Cream Bun</span></label>
                                <span className=' text-gray-500' >(12)</span>
                            </div>
                            <div className='flex flex-row justify-between ' >
                                <label className='gap-3 items-center flex '  ><input type="checkbox" className='form-checkbox h-4 w-4 text-black border-gray-300    ' />  <span className='text-gray-500  ' >Doughnuts</span></label>
                                <span className=' text-gray-500' >(12)</span>
                            </div>
                            <div className='flex flex-row justify-between ' >
                                <label className='gap-3 items-center flex '  ><input type="checkbox" className='form-checkbox h-4 w-4 text-black border-gray-300    ' />  <span className='text-gray-500  ' >Chocolate bars</span></label>
                                <span className=' text-gray-500' >(12)</span>
                            </div>
                            <div className='flex flex-row justify-between ' >
                                <label className='gap-3 items-center flex '  ><input type="checkbox" className='form-checkbox h-4 w-4 text-black border-gray-300    ' />  <span className='text-gray-500  ' >Bread</span></label>
                                <span className=' text-gray-500' >(12)</span>
                            </div>
                            <div className='flex flex-row justify-between ' >
                                <label className='gap-3 items-center flex '  ><input type="checkbox" className='form-checkbox h-4 w-4 text-black border-gray-300    ' />  <span className='text-gray-500  ' >Crossiants</span></label>
                                <span className=' text-gray-500' >(12)</span>
                            </div>
                            <div className='flex flex-row justify-between ' >
                                <label className='gap-3 items-center flex '  ><input type="checkbox" className='form-checkbox h-4 w-4 text-black border-gray-300    ' />  <span className='text-gray-500  ' >Cream rolls</span></label>
                                <span className=' text-gray-500' >(12)</span>
                            </div>
                            <div className='flex flex-row justify-between ' >
                                <label className='gap-3 items-center flex '  ><input type="checkbox" className='form-checkbox h-4 w-4 text-black border-gray-300    ' />  <span className='text-gray-500  ' >Fruit cakes</span></label>
                                <span className=' text-gray-500' >(12)</span>
                            </div>
                            <div className='flex flex-row justify-between ' >
                                <label className='gap-3 items-center flex '  ><input type="checkbox" className='form-checkbox h-4 w-4 text-black border-gray-300    ' />  <span className='text-gray-500  ' >Pastries</span></label>
                                <span className=' text-gray-500' >(12)</span>
                            </div>
                        </div>
                    </div>

                    <hr className='border-t border-customBg  w-[42vh] my-5  ' />
                    <div className=' flex flex-col  gap-y-2  w-[40vh]  h-[35vh]' >
                        <h2 className='text-lg font-bold' >Shop by Occasions</h2>
                        <div className=' gap-y-2 flex flex-col ' >
                            <div className='flex flex-row justify-between ' >
                                <label className='gap-3 items-center flex '  ><input type="checkbox" className='form-checkbox h-4 w-4 text-black border-gray-300    ' />  <span className='text-gray-500  ' >Mother's Day </span></label>
                                <span className=' text-gray-500' >(12)</span>
                            </div>
                            <div className='flex flex-row justify-between ' >
                                <label className='gap-3 items-center flex '  ><input type="checkbox" className='form-checkbox h-4 w-4 text-black border-gray-300    ' />  <span className='text-gray-500  ' >Father's Day</span></label>
                                <span className=' text-gray-500' >(12)</span>
                            </div>
                            <div className='flex flex-row justify-between ' >
                                <label className='gap-3 items-center flex '  ><input type="checkbox" className='form-checkbox h-4 w-4 text-black border-gray-300    ' />  <span className='text-gray-500  ' >Valentines Day</span></label>
                                <span className=' text-gray-500' >(12)</span>
                            </div>
                            <div className='flex flex-row justify-between ' >
                                <label className='gap-3 items-center flex '  ><input type="checkbox" className='form-checkbox h-4 w-4 text-black border-gray-300    ' />  <span className='text-gray-500  ' >Rakshabandhan</span></label>
                                <span className=' text-gray-500' >(12)</span>
                            </div>
                            <div className='flex flex-row justify-between ' >
                                <label className='gap-3 items-center flex '  ><input type="checkbox" className='form-checkbox h-4 w-4 text-black border-gray-300    ' />  <span className='text-gray-500  ' >Baby shower</span></label>
                                <span className=' text-gray-500' >(12)</span>
                            </div>
                            <div className='flex flex-row justify-between ' >
                                <label className='gap-3 items-center flex '  ><input type="checkbox" className='form-checkbox h-4 w-4 text-black border-gray-300    ' />  <span className='text-gray-500  ' >Wedding</span></label>
                                <span className=' text-gray-500' >(12)</span>
                            </div>
                            <div className='flex flex-row justify-between ' >
                                <label className='gap-3 items-center flex '  ><input type="checkbox" className='form-checkbox h-4 w-4 text-black border-gray-300    ' />  <span className='text-gray-500  ' >Birthday</span></label>
                                <span className=' text-gray-500' >(12)</span>
                            </div>
                        </div>
                    </div>
                    <hr className='border-t border-customBg  w-[42vh] my-5  ' />
                    <motion.div className="w-[42vh] cursor-pointer "  // Tailwind CSS to set image size (optional)
                        whileHover={{ rotate: 10 }}  // Rotating the image by 35 degrees
                        transition={{ duration: 0.5 }} >
                        <img src="collection-banner-02.jpg" className='w-[42vh]' alt="" />
                    </motion.div>
                </div>
                <div>
                    <h2 className='text-xl font-bold' >Collection Left(23)</h2>
                    <div className='sm:flex sm:grid grid  sm:grid-cols-3 grid-cols-2 p-4 gap-y-5  mt-14 sm:gap-7 sm:gap-y-14 sm:grid-rows-3' >
                    <div className='sm:h-[55vh]  h-[50vh] w-[20vh]  sm:w-[45vh] bg-white sm:px-9  flex flex-col items-center ' >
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
                    <div className='sm:h-[55vh]  h-[50vh] w-[20vh]  sm:w-[45vh] bg-white sm:px-9  flex flex-col items-center ' >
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
                    <div className='sm:h-[55vh]  h-[50vh] w-[20vh]  sm:w-[45vh] bg-white sm:px-9  flex flex-col items-center ' >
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
                    <div className='sm:h-[55vh]  h-[50vh] w-[20vh]  sm:w-[45vh] bg-white sm:px-9  flex flex-col items-center ' >
                        <img src="p-11.jpg" className='sm:scale-125   ' alt="" />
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
                    <div className='sm:h-[55vh]  h-[50vh] w-[20vh]  sm:w-[45vh] bg-white sm:px-9  flex flex-col items-center ' >
                        <img src="p-17.jpg" className='sm:scale-125   ' alt="" />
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
                    <div className='sm:h-[55vh]  h-[50vh] w-[20vh]  sm:w-[45vh] bg-white sm:px-9  flex flex-col items-center ' >
                        <img src="p-19.jpg" className='sm:scale-125   ' alt="" />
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
                    <div className='sm:h-[55vh]  h-[50vh] w-[20vh]  sm:w-[45vh] bg-white sm:px-9  flex flex-col items-center ' >
                        <img src="p-21.jpg" className='sm:scale-125   ' alt="" />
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
                    <div className='sm:h-[55vh]  h-[50vh] w-[20vh]  sm:w-[45vh] bg-white sm:px-9  flex flex-col items-center ' >
                        <img src="p-16.jpg" className='sm:scale-125   ' alt="" />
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
                    <div className='sm:h-[55vh]  h-[50vh] w-[20vh]  sm:w-[45vh] bg-white sm:px-9  flex flex-col items-center ' >
                        <img src="p-4.jpg" className='sm:scale-125   ' alt="" />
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
            </div>

        </>
    )
}

export default Cakes