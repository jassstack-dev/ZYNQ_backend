import React from 'react'
import Left from '../components/login/Left'
import Right from '../components/login/Right'

const Login = () => {
  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-[#070708]">
      <div className="hidden lg:block">
        <Left />
      </div>
      <div>
        <Right />
      </div>
    </div>
  )
}

export default Login