import React from 'react'
import Template from '../components/Template'
import signUpImg from '../assets/signup.png'

const Signup = ({ setUserLogin }) => {
  return (
    <div className='w-full flex justify-center items-center min-h-[calc(100vh-80px)]'>

      <div className='w-11/12 max-w-275'>
        <Template
          title="Create Your Account"
          desc1="Join thousands of learners building real skills."
          desc2="Start your journey toward a stronger career."
          image={signUpImg}
          formtype="signup"
          setUserLogin={setUserLogin}
        />
      </div>

    </div>
  )
}

export default Signup
