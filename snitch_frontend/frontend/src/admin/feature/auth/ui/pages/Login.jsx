
import React from "react";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import {useDispatch, useSelector} from 'react-redux'
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { loginUser } from "../../state/authActions";
import { setAccessToken, setUser } from "../../state/authSlice";


const Login = () => {

    const {register, handleSubmit, reset,  formState:{errors} } =  useForm()


const dispatch = useDispatch()

  const navigate = useNavigate()

    async function formSubmit(data){
        try {
          const response = await loginUser(data)
          console.log('RESPONSE IN THE LOGIN FILE',response)
          console.log('RESPONSE IN THE LOGIN FILE',response.accessToken)

          dispatch(setUser(response))
          dispatch(setAccessToken(response.accessToken))
          
         

         
   
        } catch (error) {
          console.log('error in the form submit', error)
          
        }
    }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-lg shadow-indigo-600/20">
            A
          </div>
          <h1 className="text-2xl font-bold text-white">
            Admin Panel
          </h1>
          <p className="text-slate-400 text-sm mt-2">
            Welcome back! Please enter your details.
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 sm:p-9 shadow-2xl">

          <h2 className="text-xl font-semibold text-white mb-2">
            Sign in to your account
          </h2>
          <p className="text-slate-400 text-sm mb-8">
            Enter your credentials to continue.
          </p>

          <form onSubmit={handleSubmit(formSubmit)} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                <input
                  type="email"
                  {...register('email')}
                  placeholder="admin@example.com"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl py-3.5 pl-12 pr-4 text-white text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-slate-300">
                  Password
                </label>
                <button
                  type="button"
                  className="text-xs text-indigo-400 hover:text-indigo-300"
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                <input
                  type="password"
                  {...register('password')}
                  placeholder="Enter your password"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl py-3.5 pl-12 pr-12 text-white text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                />
                <Eye className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5 cursor-pointer" />
              </div>
            </div>

            {/* Remember */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="accent-indigo-500 w-4 h-4"
              />
              <label
                htmlFor="remember"
                className="text-sm text-slate-400"
              >
                Remember me
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition duration-200 shadow-lg shadow-indigo-600/20"
            >
              Sign In
              <ArrowRight size={18} />
            </button>

          </form>
        </div>

        <p className="text-center text-slate-600 text-xs mt-8">
          © 2026 Admin Panel. All rights reserved.
        </p>

      </div>
    </div>
  );
};

export default Login;
