import React, { useEffect, useState } from 'react'

import { Link } from 'react-router-dom'
import Table from '../components/Table'
import axios from 'axios';


function Order() {

    const [user, setUser] = useState([]);
    const loadUsers = async () => {
        const result = await axios.get("http://localhost/phpbasic/view.php");
        setUser(result.data.phpresult);
        console.log(result.data.phpresult);
    }
    useEffect(() => {
        loadUsers();
    }, []);


    return (
        <div className='sm:px-20  sm:flex  flex flex-col sm:flex-row  sm:gap-10 px-2  sm:py-28' >
            <div className=' sm:w-[60vh] w-full border border-customBg flex flex-col ' >
                <div className='h-[20vh] flex items-center px-8 border gap-4 border-b-customBg ' >
                    <img src="testi-1.jpg" className='border-dashed border-2 rounded-full border-customBg' alt="" />
                    <div className='flex flex-col gap-2 '>
                        <h1 className='text-2xl font-bold' >Sameer</h1>
                        <label className='text-gray-500  ' > joined june 22/2024 </label>
                    </div>
                </div>
                <Link to='/order' > <button className='w-full border border-b-customBg h-[8vh] text-lg justify-start flex items-center px-7 bg-customBg text-white ' > Orders </button></Link>
                <Link to='/profile' >  <button className='w-full border border-b-customBg h-[8vh] text-lg justify-start flex items-center px-7  text-gray-600  ' > Profile </button></Link>
                <Link to='/address' ><button className='w-full border border-b-customBg h-[8vh] text-lg justify-start flex items-center px-7  text-gray-600' > Address </button></Link>
                <Link to='/pro-wishlist' ><button className='w-full border border-b-customBg h-[8vh] text-lg justify-start flex items-center px-7  text-gray-600' > Wishlist </button></Link>
                <button className='w-full border border-b-customBg h-[8vh] text-lg justify-start flex items-center px-7  text-gray-600' > Change password </button>
                <button className='w-full border border-b-customBg h-[8vh] text-lg justify-start flex items-center px-7  text-gray-600' > Sign out </button>
            </div>
            <div className='overflow-x-auto mt-5 ' >
                <h1 className='text-xl font-semibold' >Orders</h1>
                <table border="1 " className='border-customBg sm:w-[120vh] w-full   mt-5  border ' cellPadding="15">
                    <thead className='border  border-customBg' >
                        <tr  >
                            <th className='text-left' >Order</th>
                            <th className='text-left' >Date purchased</th>
                            <th className='text-left' >Status</th>
                            <th className='text-left' >Total</th>
                            <th className='text-left' >Action </th>
                        </tr>
                    </thead>
                    <tbody className=''>
                        {user.map((res) =>

                            <tr className='hover:bg-gray-200  '     >
                                <td>{res.orderid}</td>
                                <td>{res.date}</td>
                                <td className={`
                                if (${res.status}==='cancelled'){
                                text-red-500
                                }  
                                if ({${res.status}=='Delievered'){
                                text-green-500
                                } `  } > {res.status}</td>
                                <td>₹{res.total}</td>
                                <td><span className='cursor-pointer' >view</span> </td>
                            </tr>

                        )}
                        <tr className='hover:bg-gray-200' >
                            <td>34VB5540K83</td>
                            <td>April 11, 2022</td>
                            <td className='text-cyan-500' >In Progress</td>
                            <td>₹540.50</td>
                            <td>view</td>
                        </tr>
                        <tr className='hover:bg-gray-200  ' >
                            <td>78A643CD409</td>
                            <td>April 13, 2022</td>
                            <td className='text-yellow-400' >Delayed</td>
                            <td>₹630.50</td>
                            <td><span className='cursor-pointer' >view</span> </td>
                        </tr>
                        <tr className='hover:bg-gray-200  ' >
                            <td>78A643CD409</td>
                            <td>April 18, 2022</td>
                            <td className='text-green-500' >Delieverd</td>
                            <td>₹400.50</td>
                            <td><span className='cursor-pointer' >view</span> </td>
                        </tr>
                        <tr className='hover:bg-gray-200  ' >
                            <td>78A643CD409</td>
                            <td>April 20, 2022</td>
                            <td className='text-green-500' >Delievered</td>
                            <td>₹350.50</td>
                            <td><span className='cursor-pointer' >view</span> </td>
                        </tr>

                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Order