import React from 'react'
import frameImg from '../assets/frame.png'
import SignupForm from './SignupForm'
import LogInForm from './LogInForm'
import { FcGoogle } from "react-icons/fc";


const Template = ({title, desc1, desc2, image, formtype, setUserLogin}) => {
  return (

    <div className='flex flex-col-reverse lg:flex-row items-center justify-between gap-12'>

      {/* LEFT SECTION */}
      <div className='w-full lg:w-1/2'>

        <h1 className='text-3xl font-bold mb-4'>{title}</h1>

        <p className='text-slate-400 mb-6'>
          <span>{desc1}</span> <br/>
          <span className='italic text-yellow-400'>{desc2}</span>
        </p>

        {
          formtype === "signup" 
          ? (<SignupForm setUserLogin={setUserLogin} />)
          : (<LogInForm setUserLogin={setUserLogin} />)
        }

        {/* Divider */}
        <div className='flex items-center my-6 gap-2'>
          <div className='h-px bg-slate-600 w-full'></div>
          <p className='text-slate-400 text-sm'>OR</p>
          <div className='h-px bg-slate-600 w-full'></div>
        </div>

        {/* Google Button */}
       <button className='w-full flex items-center justify-center gap-2 border border-slate-600 py-2 rounded-md hover:bg-slate-700 transition'>
  <FcGoogle className="text-xl"/>
  <p>
    Sign {formtype === "signup" ? "Up" : "In"} with Google
  </p>
</button>


      </div>

      {/* RIGHT SECTION (IMAGE) */}
      <div className='relative w-full lg:w-1/2 flex justify-center'>

        <img
          src={frameImg}
          alt="frame"
          className='absolute -top-4 right-4 w-[90%]'
        />

        <img
          src={image}
          alt="main"
          className='relative w-[90%]'
        />

      </div>

    </div>
  )
}

export default Template
