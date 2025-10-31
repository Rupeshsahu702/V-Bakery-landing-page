import React from 'react'
import { useState } from 'react'
import axios from 'axios';

function Signup() {
    
    const[email,setEmail] = useState('');
    const[password,setPassword]= useState('');

    const handleSubmit = () => {
        if(email.length === 0){
          alert("email has left Blank!");
        }
        else if(password.length === 0){
          alert("password has left Blank!");
        }
        
        else{
          const url = 'http://localhost/phpbasic/formsubmit.php';
          let fData = new FormData();
          fData.append('password', password);
          fData.append('email', email);
          axios.post(url, fData).then(response=> alert(response.data)).catch(error=> alert(error));
        }
      }
  return (
    <div className=' py-[15vh] ' > 
        <div className='flex flex-col justify-center items-center ' >
            <h1 className='text-4xl font-semibold ' >Sign up Account</h1>
            <h3 className='text-gray-500 gap-x-3 mt-3' >Please enter  details to signup </h3>
            <div  className='mt-[10vh] gap-5 flex flex-col ' >
            <form action=""  className='flex flex-col w-[70vh] gap-4 '  >
                <label htmlFor=""> Email Address </label>
                <input type="text"  id='email' name='email'  className='h-[6vh] border border-customBg px-4 '  value={email} onChange={(e)=> setEmail(e.target.value) }   />
                <label htmlFor=""> password </label>
                <input type="text"  className='h-[6vh] border border-customBg px-4 '   value={password} onChange={(e)=> setPassword(e.target.value) } />
                <button className='bg-customBg h-[8vh] w-[17vh]  text-white ' type='button' id='submit' name='submit'  value='Register'  onClick={handleSubmit}  >  SIGN Up</button>
            </form>
            <div className='bg-customBg h-[10vh] w-full flex gap-2 text-white justify-center items-center ' >
                Don't have an account? <span className='text-gray-200 hover:underline cursor-pointer ' >Create account</span>
            </div>
            </div>
        </div>


    </div>
  )
}

export default Signup