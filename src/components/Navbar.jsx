import React from 'react'
import logo from '../assets/Logo.svg'
import { Link } from 'react-router-dom'
import { toast } from 'react-hot-toast'

const Navbar = ({isUserLogin, setUserLogin}) => {

  return (
    <div className='w-full border-b border-slate-700 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50'>

      <div className='flex justify-between items-center w-11/12 max-w-300 mx-auto py-4'>

        {/* Logo */}
        <Link to="/">
          <img src={logo} alt="Logo" className='w-36 cursor-pointer' />
        </Link>

        {/* Nav Links */}
        <nav>
          <ul className='hidden md:flex gap-8 font-medium text-slate-300'>
            <li><Link to="/" className='hover:text-yellow-400 transition'>Home</Link></li>
            <li><Link to="/" className='hover:text-yellow-400 transition'>About</Link></li>
            <li><Link to="/" className='hover:text-yellow-400 transition'>Contact</Link></li>
          </ul>
        </nav>

        {/* Buttons */}
        <div className='flex items-center gap-4'>

          {!isUserLogin &&
            <Link to='/login'>
              <button className='border border-slate-500 px-4 py-1.5 rounded-md hover:bg-slate-700 transition'>
                Login
              </button>
            </Link>
          }

          {!isUserLogin &&
            <Link to='/signup'>
              <button className='bg-yellow-400 text-black px-4 py-1.5 rounded-md font-semibold hover:bg-yellow-300 transition'>
                Sign Up
              </button>
            </Link>
          }

          {isUserLogin &&
            <Link to='/'>
              <button
                onClick={()=>{
                  setUserLogin(false);
                  toast.success("Logged out");
                }}
                className='border border-slate-500 px-4 py-1.5 rounded-md hover:bg-slate-700 transition'
              >
                Log Out
              </button>
            </Link>
          }

          {isUserLogin &&
            <Link to='/dashboard'>
              <button className='bg-yellow-400 text-black px-4 py-1.5 rounded-md font-semibold hover:bg-yellow-300 transition'>
                Dashboard
              </button>
            </Link>
          }

        </div>

      </div>
    </div>
  )
}

export default Navbar
