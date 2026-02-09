import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai'
import { useNavigate } from 'react-router-dom';
import { FcGoogle } from "react-icons/fc";


const SignupForm = ({ setUserLogin }) => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function changeHandler(event) {
    setFormData(prev => ({
      ...prev,
      [event.target.name]: event.target.value
    }))
  }

  function SubmitHandler(event) {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Password mismatch");
      return;
    }

    setUserLogin(true);
    toast.success("Signed Up Successfully");
    navigate("/dashboard");
  }

  return (
    <form onSubmit={SubmitHandler} className='flex flex-col gap-4'>

      {/* Role Buttons */}
      <div className='flex gap-4 mb-2'>
        <button type='button' className='bg-slate-700 px-4 py-1 rounded-md'>Student</button>
        <button type='button' className='bg-slate-700 px-4 py-1 rounded-md'>Instructor</button>
      </div>

      {/* Name Fields */}
      <div className='flex gap-4'>
        <label className='w-full'>
          <p className='text-sm mb-1'>First Name <sup className='text-red-400'>*</sup></p>
          <input
            className='w-full bg-slate-800 border border-slate-600 rounded-md p-2 focus:ring-2 focus:ring-yellow-400'
            required
            type="text"
            name='firstName'
            onChange={changeHandler}
            placeholder='First Name'
            value={formData.firstName}
          />
        </label>

        <label className='w-full'>
          <p className='text-sm mb-1'>Last Name <sup className='text-red-400'>*</sup></p>
          <input
            className='w-full bg-slate-800 border border-slate-600 rounded-md p-2 focus:ring-2 focus:ring-yellow-400'
            required
            type="text"
            name='lastName'
            onChange={changeHandler}
            placeholder='Last Name'
            value={formData.lastName}
          />
        </label>
      </div>

      {/* Email */}
      <label>
        <p className='text-sm mb-1'>Email <sup className='text-red-400'>*</sup></p>
        <input
          className='w-full bg-slate-800 border border-slate-600 rounded-md p-2 focus:ring-2 focus:ring-yellow-400'
          required
          type="email"
          name='email'
          onChange={changeHandler}
          placeholder='Enter Email'
          value={formData.email}
        />
      </label>

      {/* Password Fields */}
      <div className='flex gap-4'>

        <label className='relative w-full'>
          <p className='text-sm mb-1'>Password <sup className='text-red-400'>*</sup></p>
          <input
            className='w-full bg-slate-800 border border-slate-600 rounded-md p-2 pr-10 focus:ring-2 focus:ring-yellow-400'
            required
            type={showPassword ? "text" : "password"}
            name='password'
            onChange={changeHandler}
            placeholder='Password'
            value={formData.password}
          />
          <span className='absolute right-3 top-9 cursor-pointer'
            onClick={() => setShowPassword(prev => !prev)}>
            {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
          </span>
        </label>

        <label className='relative w-full'>
          <p className='text-sm mb-1'>Confirm Password <sup className='text-red-400'>*</sup></p>
          <input
            className='w-full bg-slate-800 border border-slate-600 rounded-md p-2 pr-10 focus:ring-2 focus:ring-yellow-400'
            required
            type={showConfirmPassword ? "text" : "password"}
            name='confirmPassword'
            onChange={changeHandler}
            placeholder='Confirm Password'
            value={formData.confirmPassword}
          />
          <span className='absolute right-3 top-9 cursor-pointer'
            onClick={() => setShowConfirmPassword(prev => !prev)}>
            {showConfirmPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
          </span>
        </label>

      </div>

      {/* Button */}
      <button className='bg-yellow-400 text-black py-2 rounded-md font-semibold hover:bg-yellow-300 transition mt-2'>
        Create Account
      </button>

    </form>
  )
}

export default SignupForm;
