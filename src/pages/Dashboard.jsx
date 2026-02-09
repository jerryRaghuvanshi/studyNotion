import React from 'react'

const Dashboard = () => {
  return (
    <div className='flex flex-col gap-8'>

      {/* Welcome Section */}
      <div className='bg-slate-800 p-6 rounded-xl shadow-lg'>
        <h1 className='text-2xl font-bold'>Welcome to Dashboard</h1>
        <p className='text-slate-400 mt-2'>
          Track your learning progress and manage your account.
        </p>
      </div>

      {/* Stats Cards */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>

        <div className='bg-slate-800 p-6 rounded-xl'>
          <h2 className='text-lg font-semibold'>Courses Enrolled</h2>
          <p className='text-3xl mt-2 text-yellow-400'>3</p>
        </div>

        <div className='bg-slate-800 p-6 rounded-xl'>
          <h2 className='text-lg font-semibold'>Completed</h2>
          <p className='text-3xl mt-2 text-yellow-400'>1</p>
        </div>

        <div className='bg-slate-800 p-6 rounded-xl'>
          <h2 className='text-lg font-semibold'>Progress</h2>
          <p className='text-3xl mt-2 text-yellow-400'>45%</p>
        </div>

      </div>

      {/* Activity Section */}
      <div className='bg-slate-800 p-6 rounded-xl'>
        <h2 className='text-xl font-semibold mb-4'>Recent Activity</h2>
        <ul className='text-slate-400 space-y-2 text-sm'>
          <li>Completed React Basics Module</li>
          <li>Started Advanced Java Course</li>
          <li>Updated Profile Information</li>
        </ul>
      </div>

    </div>
  )
}

export default Dashboard
