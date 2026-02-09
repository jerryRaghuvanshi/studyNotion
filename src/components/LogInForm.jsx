import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai'
import { Link, useNavigate } from 'react-router-dom';
import { FcGoogle } from "react-icons/fc";


const LogInForm = ({ setUserLogin }) => {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [formdata, setFormdata] = useState({ email: "", password: "" });

  function changeHandler(event) {
    setFormdata(prevData => ({
      ...prevData,
      [event.target.name]: event.target.value
    }))
  }

  function SubmitHandler(event) {
    event.preventDefault();
    setUserLogin(true);
    toast.success("Logged In");
    navigate("/dashboard");
  }

  return (
    <form onSubmit={SubmitHandler} className='flex flex-col gap-4'>

      {/* Email */}
      <label className='w-full'>
        <p className='text-sm mb-1'>Email Address <sup className='text-red-400'>*</sup></p>
        <input
          required
          type="email"
          name="email"
          value={formdata.email}
          onChange={changeHandler}
          placeholder='Enter email address'
          className='w-fullbg-slate-700 border border-slate-500 text-white placeholder:text-slate-400
rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-yellow-400'
        />
      </label>

      {/* Password */}
      <label className='relative w-full'>
        <p className='text-sm mb-1'>Password <sup className='text-red-400'>*</sup></p>
        <input
          required
          type={showPassword ? "text" : "password"}
          name="password"
          value={formdata.password}
          onChange={changeHandler}
          placeholder='Enter Password'
          className='w-full bg-slate-800 border border-slate-600 rounded-md p-2 pr-10 focus:outline-none focus:ring-2 focus:ring-yellow-400'
        />

        <span
          className='absolute right-3 top-9 cursor-pointer text-lg'
          onClick={() => setShowPassword(prev => !prev)}
        >
          {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
        </span>

        <Link to="#">
          <p className='text-xs mt-1 text-yellow-400 hover:underline'>
            Forgot Password
          </p>
        </Link>
      </label>

      {/* Button */}
      <button className='bg-yellow-400 text-black py-2 rounded-md font-semibold hover:bg-yellow-300 transition mt-2'>
        Sign In
      </button>

    </form>
  )
}

export default LogInForm
