import React from 'react'
import Template from '../components/Template'
import loginImg from '../assets/login.png'

const Login = ({ setUserLogin }) => {
  return (
    <div className='w-full flex justify-center items-center min-h-[calc(100vh-80px)]'>

      <div className='w-11/12 max-w-275'>
        <Template
          title="Welcome Back"
          desc1="Build skills for today, tomorrow and beyond."
          desc2="Education to future-proof your career."
          image={loginImg}
          formtype="login"
          setUserLogin={setUserLogin}
        />
      </div>

    </div>
  )
}

export default Login
