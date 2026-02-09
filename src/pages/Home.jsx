import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='flex flex-col items-center text-center gap-10'>

      {/* Hero Section */}
      <div className='max-w-200 mt-10'>
        <h1 className='text-4xl md:text-5xl font-bold leading-tight'>
          Learn Skills That Shape Your <span className='text-yellow-400'>Future</span>
        </h1>

        <p className='text-slate-400 mt-4'>
          Build real world projects, gain practical knowledge and boost your career
          with our modern learning platform.
        </p>

        <div className='flex gap-4 justify-center mt-6'>
          <Link to="/signup">
            <button className='bg-yellow-400 text-black px-6 py-2 rounded-md font-semibold hover:bg-yellow-300 transition'>
              Get Started
            </button>
          </Link>

          <Link to="/login">
            <button className='border border-slate-600 px-6 py-2 rounded-md hover:bg-slate-700 transition'>
              Login
            </button>
          </Link>
        </div>
      </div>

      {/* Feature Cards */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-10'>

        <div className='bg-slate-800 p-6 rounded-xl shadow-lg'>
          <h2 className='text-xl font-semibold mb-2'>Learn Anywhere</h2>
          <p className='text-slate-400 text-sm'>
            Access courses anytime from any device and continue your learning journey.
          </p>
        </div>

        <div className='bg-slate-800 p-6 rounded-xl shadow-lg'>
          <h2 className='text-xl font-semibold mb-2'>Expert Mentors</h2>
          <p className='text-slate-400 text-sm'>
            Learn from industry experts and gain real world experience.
          </p>
        </div>

        <div className='bg-slate-800 p-6 rounded-xl shadow-lg'>
          <h2 className='text-xl font-semibold mb-2'>Build Projects</h2>
          <p className='text-slate-400 text-sm'>
            Work on practical projects to strengthen your portfolio.
          </p>
        </div>

      </div>

    </div>
  )
}

export default Home
