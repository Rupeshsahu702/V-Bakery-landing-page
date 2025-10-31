import { data } from 'autoprefixer';
import React, { useState } from 'react'
import axios from 'axios';


function Dashboard() {
    const[orderid,setOrderid] = useState('');
    const[date,setDate]= useState('');
    const[status,setStatus] = useState('');
    const[total,setTotal] = useState('');


    const handleSubmit = () =>{
        if(orderid.length === 0){
            alert("orderid has left Blank!");
          }
          else if(date.length === 0){
            alert("password has left Blank!");
          }
          else if(status.length === 0){
            alert("password has left Blank!");
          }
          else if(total.length === 0){
            alert("password has left Blank!");
          }
          else{
            const url = 'http://localhost/phpbasic/ordersubmit.php';
            let fData = new FormData();
            fData.append('orderid', orderid);
            fData.append('date', date);
            fData.append('status', status);
            fData.append('total', total  );
            axios.post(url, fData).then(response=> alert(response.data)).catch(error=> alert(error));
            
          }
    }
    

  return (
    <div  className='flex flex-row'  >  
        <div className='border w-[30vh]  border-customBg flex flex-col items-center justify-start  ' >
            <h1 className='text-customBg  text-3xl font-semibold' >Dashboard</h1>
            <button className='bg-customBg text-white  text-2xl font-semibold w-full h-14' >Add Orders</button>


        </div> 
        <div  className='px-[20vh] h-full gap-5  py-[10vh] flex flex-col   ' > 
        <h1 className='text-4xl font-semibold' >Order details</h1>
            <div className='flex flex-col  gap-5 items-center ' >  
                
                <div className='flex flex-row gap-4 items-center ' > 
                <label htmlFor="" className='text-xl font-semibold' > Order id  </label>
                <input type="text"   id='orderid' name='orderid'  className='h-[6vh] border px-4 border-customBg'  value={orderid} onChange={(e) => setOrderid(e.target.value) }   /> 
                </div>
                <div className='flex flex-row gap-4 items-center ' >
                <label htmlFor="" className='text-xl font-semibold' > Date </label>
                <input type="date" id='date' name='date'  className='h-[7vh] px-3 border ml-[5vh] ' value={date} onChange={(e)=>setDate(e.target.value) }   />
                </div>
                <div className='flex flex-row gap-4 items-center ' >
                <label htmlFor=""  className='text-xl font-semibold' > Status </label>
                <select className='ml-4 w-[20vh] h-[4vh]  '    name="options" id="dropdown"   value={status}   onChange={(e)=> setStatus(e.target.value)  }  > 
                    <option value="Delievered">Delievered</option>
                    <option value="InProgress">In progress</option>
                    <option value="Cancelled">Cancelled</option>
                     </select>
                </div>
                <div className='flex flex-row gap-4 items-center ' >
                <label htmlFor="" className='text-xl font-semibold' >Total Amount</label>
                <input type="text"   className='h-[6vh] border px-4 border-customBg'    id='total' name='total' value={total}   onChange={(e)=> setTotal(e.target.value)  }   />
                </div>
                <button className='bg-customBg  h-[6vh] w-[10vh] text-white  ' onClick={handleSubmit}  >ADD</button>
                
                 </div>
        </div>
    </div>
  )
}

export default Dashboard