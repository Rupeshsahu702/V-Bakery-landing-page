import React from 'react'
import {Link} from 'react-router-dom'

function Profile() {
    return (
        <>
          <Navbar />
            <div className='sm:px-20 sm:flex sm:gap-10  px-2   sm:py-28' >
                <div className=' sm:w-[60vh] border border-customBg flex w-full flex-col ' >
                    <div className='h-[20vh] flex items-center px-8 border gap-4 border-b-customBg ' >
                        <img src="testi-1.jpg" className='border-dashed border-2 rounded-full border-customBg' alt="" />
                        <div className='flex flex-col gap-2 '>
                            <h1 className='text-2xl font-bold' >Sameer</h1>
                            <label className='text-gray-500  ' > joined june 22/2024 </label>
                        </div>
                    </div>
                    <Link to='/order' > <button className='w-full border border-b-customBg h-[8vh] text-lg justify-start flex items-center px-7 text-gray-600 ' > Orders </button></Link>
                    <Link to='/profile' ><button className='w-full border border-b-customBg h-[8vh] text-lg justify-start flex items-center px-7 bg-customBg text-white  ' > Profile </button></Link>
                    <Link to='/address' ><button className='w-full border border-b-customBg h-[8vh] text-lg justify-start flex items-center px-7  text-gray-600' > Address </button></Link>
                    <Link to='/pro-wishlist' ><button className='w-full border border-b-customBg h-[8vh] text-lg justify-start flex items-center px-7  text-gray-600' > Wishlist </button></Link>
                    <button className='w-full border border-b-customBg h-[8vh] text-lg justify-start flex items-center px-7  text-gray-600' > Change password </button>
                    <button className='w-full border border-b-customBg h-[8vh] text-lg justify-start flex items-center px-7  text-gray-600' > Sign out </button>
                </div>
                <div className='w-full gap-5 mt-5 flex flex-col' >
                    <h1 className='text-xl font-semibold' >Profile</h1> 
                    <hr  className='border-t border-customBg w-full' />
                    <div className='sm:flex  flex flex-col sm:flex-row gap-4 w-full  justify-between ' >
                    <div className='flex flex-col gap-4' >
                        <label  className='font-semibold' > Full name </label>
                        <input type="text" placeholder='Full name' className=' h-[6vh] border px-4 border-customBg w-full sm:w-[65vh] ' />
                        <label htmlFor=""  className='font-semibold' > Email Address </label>
                        <input type="text" placeholder='Email-address' className=' h-[6vh] border px-4 border-customBg ' />
                        <label htmlFor=""  className='font-semibold'> New Password </label>
                        <input type="text"  placeholder='New password' className=' h-[6vh] border px-4 border-customBg ' />
                    </div>
                    <div className='flex flex-col gap-4 justify-end' >
                    <label htmlFor=" " className='font-semibold' > phone number </label>
                    <input type="text"  placeholder='phone number' className=' h-[6vh] border px-4 border-customBg w-[65vh] ' />
                    
                    <label htmlFor="" className='font-semibold' > Confirm password</label>
                    <input type="text" placeholder='confirm password' className=' h-[6vh] border px-4 border-customBg ' />
                    </div>
                    </div>
                    <hr  className='border-t border-customBg w-full' />
                    <button className='h-[6vh] w-[20vh] bg-customBg text-white ' >UPDATE PROFILE</button>
                </div>
            </div>
    
        </>
    )
}

export default Profile