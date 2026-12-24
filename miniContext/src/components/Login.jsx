
import React, { useContext, useState } from 'react'
import userContext from '../context/userContext'


function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const {setUser} = useContext(userContext)

    const submitHandler = (ele) => {
     console.log(ele)
     ele.preventDefault()
     console.log(email)
     console.log(password)
     setUser({email, password})
    }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4">

      <div className="w-full max-w-md bg-gray-900 p-8 rounded-2xl border border-gray-800 shadow-xl">

        <h1 className="text-3xl font-bold text-white text-center mb-2">
          Welcome Back!
        </h1>

        <p className="text-gray-400 text-center mb-8">
          Please login to your account
        </p>

        <form onSubmit={(ele)=> submitHandler(ele)}  className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-gray-300 mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-lg outline-none focus:border-blue-500"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-300 mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-lg outline-none focus:border-blue-500"
                value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />
          </div>

          {/* Remember & Forgot */}
          <div className="flex items-center justify-between text-sm">

            <label className="flex items-center gap-2 text-gray-400">
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#" className="text-blue-500 hover:text-blue-400">
              Forgot Password?
            </a>

          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300"
          >
            Login
          </button>

        </form>

     

      </div>
    </div>
  );
}

export default Login;
