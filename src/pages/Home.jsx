import React from 'react'
import Navbar from '../components/Navbar'
import VideoComponent from '../components/VideoComponent'
import { IoIosArrowRoundForward } from "react-icons/io";
import { motion } from 'framer-motion';
import { FaRegStar } from "react-icons/fa";
import Carouselpage from '../components/Carousel';
import { FaInstagram } from "react-icons/fa";

const Home = () => {
    return (
        <>
          <Navbar />
            <VideoComponent className=' sm:relative w-full' />

            <div className='bg-white absolute p-0 pt-1 sm:h-[130vh]   w-full sm:flex  sm:p-24 sm:pt-36  sm:mt-[-40vh]' >

                <div className='sm:h-[78vh] h-[50vh] w-[30vh] sm:mt-[-1vh]  ml-8 mt-10  sm:w-[78vh] overflow-hidden  ' >
                    <img src="cake1.png" className='overflow-hidden transition-all ease-in duration-200 hover:scale-[110%]' alt="" />
                </div>
                <img src="cake2.png" className='sm:h-[40vh] sm:ml-[53vh]  mt-[-30vh]  h-[20vh] sm:mt-[44vh] absolute  transition-all ease-in duration-200 hover:scale-[110%] ' alt="" />
                <div
                    animate={{ rotate: 360 }}
                    className='absolute' >
                    <img src="banner2-circle.png" className='sm:h-[20vh] sm:w-[20vh] mt-[-55vh] ml-[25vh]   h-[11vh]  sm:ml-[68vh] sm:mt-[-10vh]  ' alt="" />
                </div>
                <div className=' sm:ml-[30vh] px-3 mt-[-10vh]  sm:mt-[-5vh] ' >
                    <h2 className='sm:text-2xl text-lg font-semibold text-yellow-900 ' > We bake with love, from classic  flavors <br /> to innovative creations </h2>
                    <div class="border-solid my-2 border-2 border-yellow-900 ..."></div>
                    <h1 className='h1 text-7xl font-bold text-customBg ' >step into world of <br />Sweetness</h1>
                    <p className='text-md text-gray-500 mt-10' >Welcome to  <b>'The V Square Bakery & Cake Shop'</b> , where <br />
                        every bite tells a story! We've been crafting delectable <br />
                        treats that delight the senses and warm the heart. Our <br />
                        passion for baking stems from a family tradition passed <br />
                        down through generations, where recipes were cherished <br />
                        secrets and every cake was an expression of love</p>
                    <div className='flex  gap-10 mt-10'>
                        <img src="deal-03.jpg" className='h-[20vh]' alt="" />
                        <img src="deal-04.jpg" className='h-[20vh]' alt="" />
                        <img src="deal-05.jpg" className='h-[20vh]  ' alt="" />
                    </div>

                    <div className='flex gap-4 mt-14 flex-row' >
                        <hr class="border-t w-[15vh] border-customBg my-4" />
                        <img src="border-icon.png" className='ml-6' alt="" />
                        <hr class="border-t  w- border-customBg my-4" />
                    </div>
                    <button className='h-14 text-white hover:text-customBg hover:bg-white  shadow-xl  mt-7 ml-[15vh]  w-40 bg-customBg' >MY STORY</button>
                </div>
            </div>
            <div className='h-[63vh]  bg-white  relative mt-[160vh]  sm:relative sm:mt-[95vh] flex-col px-2 sm:flex-row sm:flex justify-between sm:px-16' >
                <div className=' h-[50vh] w-[44vh] border-2 border-gray-200 flex  flex-col items-center  ' >
                    <div className='bg-gray-200 h-[11vh] w-[11vh] p-2 flex rounded-full my-8 ' >
                        <img src="w1.png" className='h-[9vh] ' alt="" />
                    </div>
                    <h2 className=' font-roboto font-semibold text-lg ' >A best quality</h2>
                    <div className='text-lg text-gray-500 mt-7 ' > "Experience the epitome of taste </div>
                    <div className='text-lg text-gray-500'> and elegance with our cakes, </div>
                    <div className='text-lg text-gray-500'>crafted meticulously to perfection."</div>
                </div>
                <div className=' h-[50vh] w-[44vh] border-2 border-gray-200 flex  flex-col items-center  ' >
                    <div className='bg-gray-200 h-[11vh] w-[11vh] p-2 flex rounded-full my-8 ' >
                        <img src="w2.png" className='h-[9vh] ' alt="" />
                    </div>
                    <h2 className=' font-roboto font-semibold text-lg ' >Fast delieverd</h2>
                    <div className='text-lg text-gray-500 mt-7 ' > "Need it fast? Enjoy lightning-fast</div>
                    <div className='text-lg text-gray-500'>delivery straight to your doorstep</div>
                    <div className='text-lg text-gray-500'>ensuring your cravings are satisfied</div>
                    <div className='text-lg text-gray-500'>in no Time."</div>
                </div>
                <div className=' h-[50vh] w-[44vh] border-2 border-gray-200 flex  flex-col items-center  ' >
                    <div className='bg-gray-200 h-[11vh] w-[11vh] p-2 flex rounded-full my-8 ' >
                        <img src="w3.png" className='h-[9vh] ' alt="" />
                    </div>
                    <h2 className=' font-roboto font-semibold text-lg ' >Online booking</h2>
                    <div className='text-lg text-gray-500 mt-7 ' > "Experience the ease of online </div>
                    <div className='text-lg text-gray-500'> booking with our seamless service.</div>
                    <div className='text-lg text-gray-500'>With just a few clicks, you can</div>
                    <div className='text-lg text-gray-500'>reserve your favorite treats hassle-</div>
                    <div className='text-lg text-gray-500'>-free."</div>
                </div>
                <div className=' h-[50vh] w-[44vh] border-2 border-gray-200 flex  flex-col items-center  ' >
                    <div className='bg-gray-200 h-[11vh] w-[11vh] p-2 flex rounded-full my-8 ' >
                        <img src="w4.png" className='h-[9vh] ' alt="" />
                    </div>
                    <h2 className=' font-roboto font-semibold text-lg ' >Best raw material</h2>
                    <div className='text-lg text-gray-500 mt-7 ' > "Our cakes are crafted using only</div>
                    <div className='text-lg text-gray-500'> the finest raw materials, sourced</div>
                    <div className='text-lg text-gray-500'>from trusted suppliers known for</div>
                    <div className='text-lg text-gray-500'>their quality and freshness."</div>
                </div>

            </div>
            <div className='sm:h-[80vh]   sm:mt-5  mt-[150vh]     w-full sm:absolute overflow-hidden '>
                <img src="about.jpg" className='w-full absolute hidden sm:block  overflow-hidden ' alt="" />
                <div className='absolute sm:flex  h-[115vh]  px-3 bg-yellow-950 sm:bg-transparent ' >
                    <div className=' sm:bg-none  ' >
                        <img src="/deliver-cake.png" className=' sm:relative  h-[40vh] w-[40vh]  sm:w-[70vh] mt-16 ml-8 sm:h-[70vh] sm:ml-[15vh] sm:mt-[10vh] ' alt="" />
                    </div>
                    <div className='relative  sm:bg-none bg-yellow-950 sm:bg-transparent mt-10  sm:ml-[16vh] sm:mt-[15vh]' >
                        <h3 className='text-yellow-400 text-2xl sm:text-3xl mb-6'  >From Our Oven to your Home</h3>
                        <h1 className='text-white text-3xl sm:text-6xl h1' > "Bringing happiness to your doorstep within <br /> two hours"  </h1>
                        <div className='text-lg font-thin mt-3 sm:mt-8 text-white' >Our team of expert will soon deliver the best cake for your celebration to your</div>
                        <div className='text-lg font-thin mb-5 text-white' >home so that you can celebrate without any hassle.</div>
                        <h1 className='h1 text-6xl text-yellow-400' >Delivery within two hours</h1>
                        <h3 className='text-yellow-400 text-lg mt-9 font-semibold'> ORDER NOW </h3>
                        <div className='bg-yellow-400 h-[8vh] w-[8vh] flex items-center justify-center rounded-full ml-[17vh] mt-[-6vh]  hover:bg-white hover:text-customBg transition-all ease-in duration-200 cursor-pointer ' >  <  IoIosArrowRoundForward className='text-4xl' /> </div>
                    </div>
                </div>

            </div>
            <div className='sm:h-[120vh] mt-[110vh] sm:mt-[80vh] w-full flex flex-col  items-center' >
                <h2 className='text-customBg text-md font-semibold mt-[13vh] mb-3 ' >"QUALITY, PASSION, AND INNOVATION IN EVERY BAKING COLLECTIONS" </h2>
                <h1 className='font-semibold text-2xl sm:text-5xl' >SHOP BY CATEGORY</h1>
                <div className='flex flex-col  mt-5 sm:flex-row sm:mt-[15vh] gap-4 '>
                    <div className='h-[70vh] sm:w-[45vh]  sm:ml-1 ml-3  bg-stone-100 p-9' >
                        <img src="category-icon-01.png" className='h-[10vh] ' alt="" />
                        <div className='bg-stone-100 border border-customBg h-[7vh] w-[7vh] flex items-center justify-center rounded-full ml-[25vh] mt-[-8vh] text-customBg hover:bg-customBg hover:text-white transition-all ease-in duration-200 cursor-pointer ' >  <  IoIosArrowRoundForward className='text-4xl' /> </div>
                        <h3 className='font-bold mt-[10vh] ' >BREAD AND RUSK</h3>
                        <p className='font-roboto gap-3 text-gray-500 mt-3' >Best   quality  and  fresh  breads  are</p>
                        <p className='font-roboto gap-3 text-gray-500 mt-1 ' >available</p>
                        <img src="category-01.jpg" className='h-[33vh] ml-[5vh] mt-[1vh]  ' alt="" />
                    </div>
                    <div className='h-[70vh] w-[50vh] bg-stone-100 p-9' >
                        <img src="category-icon-04.png" className='h-[10vh] ' alt="" />
                        <div className='bg-stone-100 border border-customBg h-[7vh] w-[7vh] flex items-center justify-center rounded-full ml-[33vh] mt-[-8vh] text-customBg hover:bg-customBg hover:text-white transition-all ease-in duration-200 cursor-pointer ' >  <  IoIosArrowRoundForward className='text-4xl' /> </div>
                        <h3 className='font-bold mt-[10vh] ' >CAKES</h3>
                        <p className='font-roboto gap-3 text-gray-500 mt-3' >You will definetly satisfy your sweet</p>
                        <p className='font-roboto gap-3 text-gray-500 mt-1 ' >cravings here</p>
                        <img src="category-02.jpg" className='h-[33vh] ml-[5vh] mt-[1vh]  ' alt="" />
                    </div>
                    <div className='h-[70vh] w-[50vh] bg-stone-100 p-9' >
                        <img src="category-icon-03.png" className='h-[10vh] ' alt="" />
                        <div className='bg-stone-100 border border-customBg h-[7vh] w-[7vh] flex items-center justify-center rounded-full ml-[33vh] mt-[-8vh] text-customBg hover:bg-customBg hover:text-white transition-all ease-in duration-200 cursor-pointer ' >  <  IoIosArrowRoundForward className='text-4xl' /> </div>
                        <h3 className='font-bold mt-[10vh] ' >SWEETS</h3>
                        <p className='font-roboto gap-3 text-gray-500 mt-3' >You will feel the freshness of sweets</p>
                        <p className='font-roboto gap-3 text-gray-500 mt-1 ' >and taste.</p>
                        <img src="category-05.jpg" className='h-[33vh] ml-[5vh] mt-[1vh]  ' alt="" />
                    </div>
                    <div className='h-[70vh] w-[50vh] bg-stone-100 p-9' >
                        <img src="category-icon-02.png" className='h-[10vh] ' alt="" />
                        <div className='bg-stone-100 border border-customBg h-[7vh] w-[7vh] flex items-center justify-center rounded-full ml-[33vh] mt-[-8vh] text-customBg hover:bg-customBg hover:text-white transition-all ease-in duration-200 cursor-pointer ' >  <  IoIosArrowRoundForward className='text-4xl' /> </div>
                        <h3 className='font-bold mt-[10vh] ' >PASTRY</h3>
                        <p className='font-roboto gap-3 text-gray-500 mt-3' >Our product offer sensorial journey</p>
                        <p className='font-roboto gap-3 text-gray-500 mt-1 ' >like no other</p>
                        <img src="category-04.jpg" className='h-[33vh] ml-[5vh] mt-[1vh]  ' alt="" />
                    </div>
                </div>

            </div>
            <div className='bg-stone-100 sm:h-[170vh] sm:mt-0 mt-[5vh]  w-full flex flex-col items-center' >
                <h2 className='text-customBg text-md font-semibold  mt-6 sm:mt-[13vh] sm:mb-3 ' >"YOUR PERFECT BAKERY CHOICE" </h2>
                <h1 className='sm:font-semibold font-bold  text-2xl sm:text-5xl' >Feature Bakery Items</h1>
                <div className='flex flex-row gap-3 sm:ml-0  mt-[15vh] ' >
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
                    <div className='sm:h-[55vh]  h-[50vh] w-[20vh]  sm:w-[45vh] bg-white sm:px-9 flex flex-col items-center ' >
                        <img src="p-5.jpg" className='sm:scale-125  ' alt="" />
                        <div className='flex absolute mt-[37vh] '>
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                        </div>
                        <h2 className='absolute mt-[40vh] text-lg font-semibold  ' >Fresh bread toast</h2>
                        <div className='flex flex-row mt-[10vh] gap-3 font-bold items-center justify-center' >
                            <p className='text-customBg   text-lg' >₹240</p>
                            <hr className="border-t relative  w-12 border-black " />
                            <p className='text-gray-500 text-lg absolute ml-12' >₹290</p>
                        </div>

                    </div>
                    <div className='h-[55vh] w-[45vh] bg-white px-9  sm:flex hidden sm:block flex-col items-center ' >
                        <img src="p-7.jpg" className='scale-125 m ' alt="" />
                        <div className='flex absolute mt-[37vh] '>
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                        </div>
                        <h2 className='absolute mt-[40vh] text-lg font-semibold  ' >Free sugar toast</h2>
                        <div className='flex flex-row mt-[10vh] gap-3 font-bold items-center justify-center' >
                            <p className='text-customBg   text-lg' >₹240</p>
                            <hr className="border-t relative  w-12 border-black " />
                            <p className='text-gray-500 text-lg absolute ml-12' >₹290</p>
                        </div>

                    </div>
                    <div className='h-[55vh] w-[45vh] bg-white px-9  sm:flex  hidden sm:block flex-col items-center ' >
                        <img src="p-9.jpg" className='scale-125 m ' alt="" />
                        <div className='flex absolute mt-[37vh] '>
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                        </div>
                        <h2 className='absolute mt-[40vh] text-lg font-semibold  ' >Fresh Bread</h2>
                        <div className='flex flex-row mt-[10vh] gap-3 font-bold items-center justify-center' >
                            <p className='text-customBg   text-lg' >₹240</p>
                            <hr className="border-t relative  w-12 border-black " />
                            <p className='text-gray-500 text-lg absolute ml-12' >₹290</p>
                        </div>

                    </div>
                </div>
                <div className='flex flex-row gap-3 mt-[10vh] ' >
                    <div className='sm:h-[55vh]  h-[50vh] w-[20vh]  sm:w-[45vh] bg-white sm:px-9  flex  flex-col items-center ' >
                        <img src="p-11.jpg" className='sm:scale-125 m ' alt="" />
                        <div className='flex absolute mt-[37vh] '>
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                        </div>
                        <h2 className='absolute mt-[40vh] text-lg font-semibold  ' >Fresh jamun pastry</h2>
                        <div className='flex flex-row mt-[10vh] gap-3 font-bold items-center justify-center' >
                            <p className='text-customBg   text-lg' >₹240</p>
                            <hr className="border-t relative  w-12 border-black " />
                            <p className='text-gray-500 text-lg absolute ml-12' >₹290</p>
                        </div>

                    </div>
                    <div className='sm:h-[55vh]  h-[50vh] w-[20vh]  sm:w-[45vh] bg-white sm:px-9  flex  flex-col items-center ' >
                        <img src="p-17.jpg" className='sm:scale-125 m ' alt="" />
                        <div className='flex absolute mt-[37vh] '>
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                        </div>
                        <h2 className='absolute mt-[40vh] text-lg font-semibold  ' >Sugar toast</h2>
                        <div className='flex flex-row mt-[10vh] gap-3 font-bold items-center justify-center' >
                            <p className='text-customBg   text-lg' >₹240</p>
                            <hr className="border-t relative  w-12 border-black " />
                            <p className='text-gray-500 text-lg absolute ml-12' >₹290</p>
                        </div>

                    </div>
                    <div className='h-[55vh] w-[45vh] bg-white px-9  sm:flex hidden sm:block  flex-col items-center ' >
                        <img src="p-19.jpg" className='scale-125 m ' alt="" />
                        <div className='flex absolute mt-[37vh] '>
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                        </div>
                        <h2 className='absolute mt-[40vh] text-lg font-semibold  ' >Chocolate cookies</h2>
                        <div className='flex flex-row mt-[10vh] gap-3 font-bold items-center justify-center' >
                            <p className='text-customBg   text-lg' >₹240</p>
                            <hr className="border-t relative  w-12 border-black " />
                            <p className='text-gray-500 text-lg absolute ml-12' >₹290</p>
                        </div>

                    </div>
                    <div className='h-[55vh] w-[45vh] bg-white px-9 sm:block hidden  sm:flex flex-col items-center ' >
                        <img src="p-21.jpg" className='scale-125 m ' alt="" />
                        <div className='flex absolute mt-[37vh] '>
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                            <FaRegStar className='text-orange-400' />
                        </div>
                        <h2 className='absolute mt-[40vh] text-lg font-semibold  ' > 5 layer cream pastry </h2>
                        <div className='flex flex-row mt-[10vh] gap-3 font-bold items-center justify-center' >
                            <p className='text-customBg   text-lg' >₹240</p>
                            <hr className="border-t relative  w-12 border-black " />
                            <p className='text-gray-500 text-lg absolute ml-12' >₹290</p>
                        </div>

                    </div>
                </div>

            </div>
            <div className='sm:h-[97vh] h-[80vh] w-full items-center px-4 py-10 bg-custombrown sm:py-[5vh] sm:px-[17vh] sm:flex' >
                <div className='' >
                    <h1 className='text-white text-5xl  sm:text-8xl h1 ' >Experience excellence in <br /> every Slice</h1>
                    <h3 className='text-customBg text-xl font-roboto mt-7 ' >Customization</h3>
                    <h2 className='text-stone-400 mt-5 sm:text-lg text-sm ' >From personalised cakes to unique pastries ,We offer custom options <br />  to suit any Occasions </h2>
                    <button className='bg-customBg text-white font-semibold sm:h-[8vh] sm:w-[25vh] h-[5vh] w-[15vh] mt-[5vh] sm:ml-0 ml-20   sm:mt-[8vh] ' >ORDER NOW!</button>
                </div>
                <div>
                    <img src="slider-img-a1.png"  className='h-[20vh] sm:mt-0  mt-[5vh] sm:h-[60vh] ' alt="" />
                </div>

            </div>
            <div className='flex sm:h-[130vh] w-full py-[15vh] items-center flex-col' >
                <h2 className='text-customBg' >THE SPECIAL MENU</h2>
                <h1 className=' font-bold text-4xl mt-3 ' >Menu of the Day</h1>
                <div className='flex sm:flex-row sm:gap-24 flex-col gap-y-4 mt-10  sm:mt-11 ' >
                    <div className='flex  gap-7 sm:gap-20 flex-row ' >
                    <div className='flex items-center sm:gap-x-3 ' > <img src="tab-1.png" className='sm:h-[8vh] h-[4vh] ' alt="" /> <h2 className=' font-bold' >BREAD</h2>  </div>
                    <div className='flex items-center sm:gap-x-3 ' > <img src="tab-2.png" className='sm:h-[8vh] h-[4vh] ' alt="" /> <h2 className=' font-bold' >CAKES</h2> </div>
                    </div>
                    <div className='flex  gap-7 sm:gap-20 flex-row' >
                    <div className='flex items-center sm:gap-x-3 ' ><img src="tab-3.png" className='sm:h-[8vh] h-[4vh] ' alt="" /> <h2 className=' font-bold' >BUN</h2> </div>
                    <div className='flex items-center  sm:gap-x-3 ' ><img src="tab-4.png" className='sm:h-[8vh] h-[4vh] ' alt="" /> <h2 className=' font-bold' >PASTRIES</h2> </div>
                    </div>
                </div>
                <div className='sm:flex sm:flex-row  gap-20 mt-24 ' >
                    <div className='flex flex-col' >
                        <div className=' sm:flex sm:flex-row flex flex-col  gap-8 items-center ' >
                            <div className=' bg-slate-100 sm:h-[16vh] rounded-full   flex items-center justify-center h-[15vh] w-[15vh]  sm:w-[16vh] ' >
                                <img src="bun-collection-01.jpg" className='h-24 rounded-full' alt="" />
                            </div>
                            <div className='flex flex-col  ' >
                                <h1 className='text-lg font-semibold' >Baguette with bread</h1>
                                <hr class="border-t border-gray-400 my-3 " />
                                <h3 className='text-lg font-bold text-customBg' >₹440</h3>
                                <h2 className=' text-gray-500  mt-3 ' >Each bite unfold a symphony of <br /> flavors</h2>
                            </div>
                            <button className='bg-customBg text-2xl  ml-[20vh] font-bold h-12 w-12 text-white flex items-center justify-center rounded-full  ' > <IoIosArrowRoundForward /> </button>
                        </div>
                        <hr class="border-t border-customBg my-7 " />
                        <div className=' sm:flex sm:flex-row flex flex-col gap-8 items-center ' >
                            <div className=' bg-slate-100 h-[16vh] rounded-full flex items-center justify-center w-[16vh] ' >
                                <img src="bun-collection-02.jpg" className='h-24 rounded-full' alt="" />
                            </div>
                            <div className='flex flex-col' >
                                <h1 className='text-lg font-semibold' >Baguette with bread</h1>
                                <hr class="border-t border-gray-400 my-3 " />
                                <h3 className='text-lg font-bold text-customBg' >₹440</h3>
                                <h2 className=' text-gray-500  mt-3 ' >Each bite unfold a symphony of <br /> flavors</h2>
                            </div>
                            <button className='bg-customBg text-2xl  ml-[20vh] font-bold h-12 w-12 text-white flex items-center justify-center rounded-full  ' > <IoIosArrowRoundForward /> </button>
                        </div>
                        <hr class="border-t border-customBg my-7 " />
                        <div className=' sm:flex sm:flex-row flex flex-col gap-8 items-center ' >
                            <div className=' bg-slate-100 h-[16vh] rounded-full flex items-center justify-center w-[16vh] ' >
                                <img src="bun-collection-03.jpg" className='h-24 rounded-full' alt="" />
                            </div>
                            <div className='flex flex-col' >
                                <h1 className='text-lg font-semibold' >Baguette with bread</h1>
                                <hr class="border-t border-gray-400 my-3 " />
                                <h3 className='text-lg font-bold text-customBg' >₹440</h3>
                                <h2 className=' text-gray-500  mt-3 ' >Each bite unfold a symphony of <br /> flavors</h2>
                            </div>
                            <button className='bg-customBg text-2xl  ml-[20vh] font-bold h-12 w-12 text-white flex items-center justify-center rounded-full  ' > <IoIosArrowRoundForward /> </button>
                        </div>
                    </div>
                    <div className='flex flex-col' >
                        <div className=' sm:flex sm:flex-row flex flex-col gap-8 items-center ' >
                            <div className=' bg-slate-100 h-[16vh] rounded-full flex items-center justify-center w-[16vh] ' >
                                <img src="bun-collection-04.jpg" className='h-24 rounded-full' alt="" />
                            </div>
                            <div className='flex flex-col' >
                                <h1 className='text-lg font-semibold' >Baguette with bread</h1>
                                <hr class="border-t border-gray-400 my-3 " />
                                <h3 className='text-lg font-bold text-customBg' >₹440</h3>
                                <h2 className=' text-gray-500  mt-3 ' >Each bite unfold a symphony of <br /> flavors</h2>
                            </div>
                            <button className='bg-customBg text-2xl  ml-[20vh] font-bold h-12 w-12 text-white flex items-center justify-center rounded-full  ' > <IoIosArrowRoundForward /> </button>
                        </div>
                        <hr class="border-t border-customBg my-7  " />
                        <div className='sm:flex sm:flex-row flex flex-col gap-8 items-center ' >
                            <div className=' bg-slate-100 h-[16vh] rounded-full flex items-center justify-center w-[16vh] ' >
                                <img src="bun-collection-05.jpg" className='h-24 rounded-full' alt="" />
                            </div>
                            <div className='flex flex-col' >
                                <h1 className='text-lg font-semibold' >Baguette with bread</h1>
                                <hr class="border-t border-gray-400 my-3 " />
                                <h3 className='text-lg font-bold text-customBg' >₹440</h3>
                                <h2 className=' text-gray-500  mt-3 ' >Each bite unfold a symphony of <br /> flavors</h2>
                            </div>
                            <button className='bg-customBg text-2xl  ml-[20vh] font-bold h-12 w-12 text-white flex items-center justify-center rounded-full  ' > <IoIosArrowRoundForward /> </button>
                        </div>
                        <hr class="border-t border-customBg my-7 w-full " />
                        <div className=' sm:flex sm:flex-row flex flex-col gap-8 items-center ' >
                            <div className=' bg-slate-100 h-[16vh] rounded-full flex items-center justify-center w-[16vh] ' >
                                <img src="bun-collection-06.jpg" className='h-24 rounded-full' alt="" />
                            </div>
                            <div className='flex flex-col' >
                                <h1 className='text-lg font-semibold' >Baguette with bread</h1>
                                <hr class="border-t border-gray-400 my-3 " />
                                <h3 className='text-lg font-bold text-customBg' >₹440</h3>
                                <h2 className=' text-gray-500  mt-3 ' >Each bite unfold a symphony of <br /> flavors</h2>
                            </div>
                            <button className='bg-customBg text-2xl  ml-[20vh] font-bold h-12 w-12 text-white flex items-center justify-center rounded-full  ' > <IoIosArrowRoundForward /> </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className='sm:h-[80vh] w-full bg-customgray flex flex-col items-center py-[15vh] ' >
                <h2 className='font-semibold text-customBg' >OUR CUSTOMER'S JOY IS OUR BEST INGREDIENT</h2>
                <h1 className='text-4xl font-bold' >Customer Love</h1>
                <img src="quote-icon.png" className='mt-[10vh]' alt="" />
                <p className='text-gray-600  hidden sm:block  text-lg   mt-8' >
                       Absolutely the best bakery in town, the cakes  are stunning and <br />
                    tasted even better than they look.Highly recommended the V-square <br />
                    bakery & cake shop for any special Occasions.
                </p>
                <div className='text-gray-600 text-lg  mt-5  sm:hidden  align-middle flex' >
                Absolutely the best bakery in town, the cakes  are stunning and 
                sted even better than they look.Highly recommended the V-square 
                bakery & cake shop for any special Occasions.

                </div>
                <div className='flex mt-7 '>
                    <FaRegStar className='text-customBg  fill-customBg' />
                    <FaRegStar className='text-customBg  fill-customBg' />
                    <FaRegStar className='text-customBg  fill-customBg' />
                    <FaRegStar className='text-customBg  fill-customBg' />
                    <FaRegStar className='text-customBg  fill-customBg' />
                </div>
                <h2 className='font-semibold text-lg mt-3 ' >Rahul</h2>

            </div  >
            <div className='flex flex-col  items-center sm:h-[70vh] ' >
                <hr className='border-t border-customBg w-full my-7'  />
                <h2 className='text-customBg text-lg font-semibold ' > @OUR INSTAGRAM </h2>
                <h1 className='text-4xl font-bold' >Follow on Instagram</h1>
                <div className='overflow-x-auto ' >

                <div className='sm:flex sm:flex-row   sm:w-[150vh]   flex sm:overflow-hidden  sm:gap-7 mt-16 ' >
                    <div className='h-[30vh] w-[32vh] overflow-hidden '  >
                        <img src="backery-instagram-01.jpg" className='  h-[30vh] w-[32vh] hover:scale-105  transition-all ease-in duration-200 cursor-pointer  '  alt="" />
                        <FaInstagram className='absolute mt-[-17vh] ml-[15vh] text-2xl  hover:visible text-white   '  />
                    </div>
                    <div className='h-[30vh] w-[32vh] overflow-hidden '  >
                        <img src="backery-instagram-02.jpg" className='  h-[30vh] w-[32vh] hover:scale-105  transition-all ease-in duration-200 cursor-pointer  '  alt="" />
                        <FaInstagram className='absolute mt-[-17vh] ml-[15vh] text-2xl  hover:visible text-white   '  />
                    </div>
                    <div className='h-[30vh] w-[32vh] overflow-hidden '  >
                        <img src="backery-instagram-03.jpg" className='  h-[30vh] w-[32vh] hover:scale-105  transition-all ease-in duration-200 cursor-pointer  '  alt="" />
                        <FaInstagram className='absolute mt-[-17vh] ml-[15vh] text-2xl  hover:visible text-white   '  />
                    </div>
                    <div className='h-[30vh] w-[32vh] overflow-hidden '  >
                        <img src="backery-instagram-04.jpg" className='  h-[30vh] w-[32vh] hover:scale-105  transition-all ease-in duration-200 cursor-pointer  '  alt="" />
                        <FaInstagram className='absolute mt-[-17vh] ml-[15vh] text-2xl  hover:visible text-white   '  />
                    </div>
                    <div className='h-[30vh] w-[32vh] overflow-hidden '  >
                        <img src="backery-instagram-05.jpg" className='  h-[30vh] w-[32vh] hover:scale-105  transition-all ease-in duration-200 cursor-pointer  '  alt="" />
                        <FaInstagram className='absolute mt-[-17vh] ml-[15vh] text-2xl  hover:visible text-white   '  />
                    </div>

                </div>
                </div>
            </div>
        </>
    )
}

export default Home