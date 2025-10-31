import React from 'react'
import { IoIosCall } from "react-icons/io";
import { IoIosMail } from "react-icons/io";
import { IoLocationSharp } from "react-icons/io5";
import { FaInstagram } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (<>
    <div className='flex  flex-col sm:flex-row bg-customgray sm:h-[55vh] sm:p-20  justify-between   ' >
        <div className='flex justify-between'  >
            <img src="bakerylogo.png" className=' sm:h-[20vh] h-[10vh]  mt-7 ml-32  sm:ml-0  sm:mt-0 '  alt="" />
            </div>  
            <div className='flex flex-col gap-y-2 ' >
                <h1 className='text-customBg font-bold mb-7 ' >QUICK LINKS </h1>
                <span className='text-gray-500' >About us</span>
                <span className='text-gray-500' >Shop by Occasion</span>
                <span className='text-gray-500' >Shop by type</span>
                <span className='text-gray-500' >Collection</span>
                <span className='text-gray-500' >Contact us</span>
                <span className='text-gray-500' >Blog</span>

            </div>
            <div className='flex flex-col gap-y-2 ' >
                <h1 className='text-customBg font-bold mb-7 ' >CONTACT US</h1>
                <span className='flex items-center text-gray-500' > <IoIosCall className='text-yellow-950 text-lg mr-3  '  /> +91-7024518022 </span>
                <span className='flex items-center text-gray-500' > <IoIosMail className='text-yellow-950 text-lg mr-3  '  /> tvscakes@gmail.com </span>
                <span className='flex items-center text-gray-500 gap-y-2 ' > <IoLocationSharp className='text-yellow-950 text-lg mr-3  '  /> BGS Avtar Complex, Opp. Jagat Mall, <br /> Gorakhpur Main Rd, Gorakhpur, Jabalpur, <br />
                 Madhya Pradesh, 48200 </span>
                 <hr className='border-t border-gray-300 w-full my-3 ' />
                 <div className='flex  ' >
                 <FaInstagram   className='text-lg ml-2 text-pink-700'  />
                 <FaFacebookF  className='text-lg ml-2 text-blue-700' />
                 <FaYoutube  className='text-lg ml-2 text-red-500' />
                 </div>

            </div>
            <div className='flex flex-col gap-y-2' >
                <h1 className='text-customBg font-bold mb-7'>STORE OPEN</h1>
                <p className='text-gray-500' >Mon to Sat : 10:30AM to 10:30PM</p>
                <p className='text-gray-500' >Sunday : All sunday close</p>
                <span className='text-gray-500' >Privacy Policy</span>
                <span className='text-gray-500' >Terms and conditions</span>
                <span className='text-gray-500' >Faq's</span>
                <span className='text-gray-500' >Shipping policy</span>
                <span className='text-gray-500' > Return, Refund & Cancellation Policy</span>

            </div>

            
    </div>
    <div className='bg-customgray h-[30vh] ' >
    <hr className='border-t border-customBg w-full  ' />
    </div>
  </>
  )
}

export default Footer