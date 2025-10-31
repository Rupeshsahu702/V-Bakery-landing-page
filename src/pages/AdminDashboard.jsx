
import React, { useState } from 'react'
import { IoSpeedometerOutline } from "react-icons/io5";
import { GrGallery } from "react-icons/gr";
import { FaList } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import { IoDocumentOutline } from "react-icons/io5";
import { MdOutlineCake } from "react-icons/md";
import { LuBoxes } from "react-icons/lu";
import { FiShoppingCart } from "react-icons/fi";
import { HiMiniUserGroup } from "react-icons/hi2";
import { FaShoppingCart } from "react-icons/fa";
import { FaBoxesStacked } from "react-icons/fa6";

function AdminDashboard() {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [dropdownOpen1, setDropdownOpen1] = useState(false);
    const [dropdownOpen2, setDropdownOpen2] = useState(false);
    const [dropdownOpen3, setDropdownOpen3] = useState(false);

    const toggleDropdown = () => {
        setDropdownOpen(!dropdownOpen);
    };
    const toggleDropdown1 = () => {
        setDropdownOpen1(!dropdownOpen1);
    };
    const toggleDropdown2 = () => {
        setDropdownOpen2(!dropdownOpen2);
    };
    const toggleDropdown3 = () => {
        setDropdownOpen3(!dropdownOpen3);
    };

    const [progress, setProgress] = useState(0);

    const increaseProgress = () => {
        if (progress < 100) {
            setProgress(progress + 10);
        }
    };

    const decreaseProgress = () => {
        if (progress > 0) {
            setProgress(progress - 10);
        }
    };
    return (
        <>
            <div className=' h-[8vh] bg-gradient-to-r from-yellow-950 via-yellow-800 to-yellow-400  sticky inset-0 z-0  items-center  flex flex-row justify-between px-3  ' >
                <img src="/bakerylogo.png" alt="" className='h-14' />
                <h1 className='text-xl text-white font-semibold  ' >  V Sqaure Bakery & Cake Shop</h1>
                <div className=' text-white flex items-center gap-2 ' >
                    <img src="/avatar.png" className='h-8' alt="" />

                </div>
            </div>
            <div className='flex ' >
                <div className="sidebar  w-[35vh] py-6 px-4 gap-3 bg-slate-950 overflow-y-auto  text-white h-[92vh] fixed flex flex-col  "    >
                    <h2 className='text-lg' > Main</h2>
                    {/* Normal Menu */}
                    <ul className="sidebar-menu  gap-1 flex flex-col   ">
                        <span className='cursor-pointer flex  w-full hover:bg-slate-600  h-11 items-center px-1 gap-3 text-lg  '  >  <IoSpeedometerOutline className='text-2xl' /> <li>Dashboard</li> </span>
                        <span className='cursor-pointer flex w-full hover:bg-slate-600  h-11 items-center px-1 gap-3 text-lg ' ><GrGallery className='text-2xl' /><li>Gallery</li></span>
                        <span className='cursor-pointer flex w-full hover:bg-slate-600  h-11 items-center px-1 gap-3 text-lg ' ><FaList className='text-2xl' /><li>Category/Collection</li></span>
                        <span className='cursor-pointer flex w-full hover:bg-slate-600  h-11 items-center px-1 gap-3 text-lg ' ><FaList className='text-2xl' /><li>Types</li></span>
                        <span className='cursor-pointer flex w-full hover:bg-slate-600  h-11 items-center px-1 gap-3 text-lg ' ><FaList className='text-2xl' /><li>Occation</li></span>
                    </ul>

                    {/* Dropdown Menu */}
                    <ul className="sidebar-menu">
                        <li>
                            <button onClick={toggleDropdown} className="dropdown-btn  text-lg flex flex-row items-center justify-between w-full  ">
                                <span className='text-lg flex flex-row items-center px-1 gap-3 ' ><IoDocumentOutline className=' text-2xl ' />  Blog </span>
                                <IoIosArrowDown className='flex' />
                            </button>
                            {dropdownOpen && (
                                <ul className="dropdown-menu px-9 flex flex-col   ">
                                    <li className='cursor-pointer flex w-[15vh] hover:bg-slate-600  h-11 items-center px-1 gap-3 text-lg ' >Add Blog</li>
                                    <li className='cursor-pointer flex w-full hover:bg-slate-600  h-11 items-center px-1 gap-3 text-lg ' >ALL Blog</li>

                                </ul>
                            )}
                        </li>
                    </ul>
                    <ul className="sidebar-menu">
                        <li>
                            <button onClick={toggleDropdown1} className="dropdown-btn  text-lg flex flex-row items-center justify-between w-full  ">
                                <span className='text-lg flex flex-row items-center px-1 gap-3 ' ><MdOutlineCake className=' text-2xl ' />  Cake </span>
                                <IoIosArrowDown className='flex' />
                            </button>
                            {dropdownOpen1 && (
                                <ul className="dropdown-menu px-9 flex flex-col   ">
                                    <li className='cursor-pointer flex w-[15vh] hover:bg-slate-600  h-11 items-center px-1 gap-3 text-lg ' >Add Cake</li>
                                    <li className='cursor-pointer flex w-full hover:bg-slate-600  h-11 items-center px-1 gap-3 text-lg ' >ALL Cake</li>

                                </ul>
                            )}
                        </li>
                    </ul>
                    <ul className="sidebar-menu">
                        <li>
                            <button onClick={toggleDropdown2} className="dropdown-btn  text-lg flex flex-row items-center justify-between w-full  ">
                                <span className='text-lg flex flex-row items-center px-1 gap-3 ' ><LuBoxes className=' text-2xl ' />  Bakery Product </span>
                                <IoIosArrowDown className='flex' />
                            </button>
                            {dropdownOpen2 && (
                                <ul className="dropdown-menu px-9 flex flex-col   ">
                                    <li className='cursor-pointer flex w-[15vh] hover:bg-slate-600  h-11 items-center px-1 gap-3 text-lg ' >Add Product</li>
                                    <li className='cursor-pointer flex w-full hover:bg-slate-600  h-11 items-center px-1 gap-3 text-lg ' >ALL Product</li>
                                </ul>
                            )}
                        </li>
                    </ul>
                    <ul className="sidebar-menu">
                        <li>
                            <button onClick={toggleDropdown3} className="dropdown-btn  text-lg flex flex-row items-center justify-between w-full  ">
                                <span className='text-lg flex flex-row items-center px-1 gap-3 ' ><FiShoppingCart className=' text-2xl ' />  Orders </span>
                                <IoIosArrowDown className='flex' />
                            </button>
                            {dropdownOpen3 && (
                                <ul className="dropdown-menu px-9 flex flex-col   ">
                                    <li className='cursor-pointer flex w-[15vh] hover:bg-slate-600  h-11 items-center px-1 gap-3 text-lg ' >Pending</li>
                                    <li className='cursor-pointer flex w-full hover:bg-slate-600  h-11 items-center px-1 gap-3 text-lg ' >In process</li>
                                    <li className='cursor-pointer flex w-full hover:bg-slate-600  h-11 items-center px-1 gap-3 text-lg ' >Dispatch</li>
                                    <li className='cursor-pointer flex w-full hover:bg-slate-600  h-11 items-center px-1 gap-3 text-lg ' >Delievered</li>
                                    <li className='cursor-pointer flex w-full hover:bg-slate-600  h-11 items-center px-1 gap-3 text-lg ' >Canclled</li>
                                    <li className='cursor-pointer flex w-full hover:bg-slate-600  h-11 items-center px-1 gap-3 text-lg ' >All order</li>
                                </ul>
                            )}
                        </li>
                    </ul>
                    <ul className='sidebar-menu  gap-1 flex flex-col  ' >
                        <span className='cursor-pointer flex  w-full hover:bg-slate-600  h-11 items-center px-1 gap-3 text-lg  '  >  <HiMiniUserGroup className='text-2xl' /> <li>Customers</li> </span>
                    </ul>
                </div>




                <div className='bg-stone-100 h-[150vh] overflow-y-auto  w-full pt-[5vh]  px-[40vh] '   >
                    <h1 className='text-3xl font-semibold '  >  Welcome Admin!</h1>
                    <h3 className='text-lg text-gray-600 font-semibold' > Dashboard </h3>
                    <div className='flex flex-row gap-10 mt-7  ' >

                        <div className=' h-[15vh] w-[45vh] bg-white flex items-center px-5 rounded-md shadow-lg  justify-between   ' >
                            <span className='flex h-[9vh] w-[9vh] rounded-full bg-slate-800 items-center justify-center text-3xl text-lime-200   ' > <FaShoppingCart />  </span>
                            <span className='font-semibold text-lg text-left ' > <ul className='text-3xl font-bold' >13</ul> Orders    </span>
                        </div>
                        <div className=' h-[15vh] w-[45vh] bg-white flex items-center px-5 rounded-md shadow-lg  justify-between   ' >
                            <span className='flex h-[9vh] w-[9vh] rounded-full bg-slate-800 items-center justify-center text-4xl text-lime-200   ' > <HiMiniUserGroup />  </span>
                            <span className='font-semibold text-lg text-left ' > <ul className='text-3xl font-bold' >12</ul> Client    </span>
                        </div>
                        <div className=' h-[15vh] w-[45vh] bg-white flex items-center px-5 rounded-md shadow-lg  justify-between   ' >
                            <span className='flex h-[9vh] w-[9vh] rounded-full bg-slate-800 items-center justify-center text-3xl text-lime-200   ' > <MdOutlineCake />  </span>
                            <span className='font-semibold text-lg text-left ' > <ul className='text-3xl font-bold' >5</ul> Cake    </span>
                        </div>
                        <div className=' h-[15vh] w-[55vh] bg-white   flex items-center px-5 rounded-md shadow-lg  justify-between   ' >
                            <span className='flex h-[9vh] w-[9vh] rounded-full bg-slate-800 items-center justify-center text-3xl text-lime-200   ' > <FaBoxesStacked />  </span>
                            <span className='font-semibold  ' > <ul className='text-3xl font-bold text-right ' >13</ul> Bakery Product    </span>
                        </div>
                    </div>
                    <div className='mt-8' >

                        <div className='h-[65vh] bg-white shadow-md   rounded-lg w-[50vh] px-3  py-5  '  >
                            <h1 className='text-lg font-semibold ' >Statistics</h1>
                            <div className='flex flex-col mt-5 gap-2  ' >
                                <div className='h-[8vh] w-full border border-gray-200 rounded-md shadow-md  p-3    '   >
                                    <span className='flex flex-row text-[13px] font-semibold justify-between ' > <h3>Pending order</h3>  <h3>9/13</h3>   </span>
                                    <div className="w-full bg-gray-200 rounded-full h-1 mb-4 mt-1 ">
                                        <div
                                            className="bg-red-500 h-1 rounded-full"
                                            style={{ width: `60%` }}
                                        ></div>
                                    </div>
                                </div>
                                <div className='h-[8vh] w-full border border-gray-200 rounded-md shadow-md  p-3    '   >
                                    <span className='flex flex-row text-[13px] font-semibold justify-between ' > <h3>In Process order</h3>  <h3>3/13</h3>   </span>
                                    <div className="w-full bg-gray-200 rounded-full h-1 mb-4 mt-1 ">
                                        <div
                                            className="bg-yellow-400 h-1 rounded-full"
                                            style={{ width: `20%` }}
                                        ></div>
                                    </div>
                                </div>
                                <div className='h-[8vh] w-full border border-gray-200 rounded-md shadow-md  p-3    '   >
                                    <span className='flex flex-row text-[13px] font-semibold justify-between ' > <h3>Dispatch order</h3>  <h3>0/13</h3>   </span>
                                    <div className="w-full bg-gray-200 rounded-full h-1 mb-4 mt-1 ">
                                        <div
                                            className="bg-blue-600 h-1 rounded-full"
                                            style={{ width: `0%` }}
                                        ></div>
                                    </div>
                                </div>
                                <div className='h-[8vh] w-full border border-gray-200 rounded-md shadow-md  p-3    '   >
                                    <span className='flex flex-row text-[13px] font-semibold justify-between ' > <h3>Delievered order</h3>  <h3>9/13</h3>   </span>
                                    <div className="w-full bg-gray-200 rounded-full h-1 mb-4 mt-1 ">
                                        <div
                                            className="bg-green-500 h-1 rounded-full"
                                            style={{ width: `50%` }}
                                        ></div>
                                    </div>
                                </div>
                                <div className='h-[8vh] w-full border border-gray-200 rounded-md shadow-md  p-3    '   >
                                    <span className='flex flex-row text-[13px] font-semibold justify-between ' > <h3>Pending order</h3>  <h3>9/13</h3>   </span>
                                    <div className="w-full bg-gray-200 rounded-full h-1 mb-4 mt-1 ">
                                        <div
                                            className="bg-blue-600 h-1 rounded-full"
                                            style={{ width: `0%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        </div>


                    </div>
                </div>

            </div>

        </>
    )
}

export default AdminDashboard