import React, { useState } from 'react'

const Right = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    setError('')
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setEmail('')
    setPassword('')
    setShowPassword(false)
    setError('')
    setIsLoggedIn(false)
  }

  return (
    <div className="w-full h-screen bg-[#070708] flex items-center justify-center px-6">
      <div className="w-full max-w-[420px] bg-[#111112] border border-white/[0.04] rounded-2xl px-8 py-12 shadow-2xl">
        {/* Brand Logo */}
        <div className="text-center mb-10">
          <h1 className="text-white text-2xl sm:text-[26px] font-bold tracking-[0.28em] uppercase">
            SNITCH
          </h1>
        </div>

        {isLoggedIn ? (
          <div className="text-center py-4 space-y-5">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto text-lg font-semibold">
              ✓
            </div>
            <div>
              <p className="text-white text-sm font-medium tracking-wide uppercase">
                Logged In Successfully
              </p>
              <p className="text-zinc-400 text-xs mt-1 break-all">
                {email}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full bg-white text-black text-xs font-semibold tracking-[0.14em] uppercase py-3.5 rounded-md hover:bg-zinc-200 transition cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-[11px] font-medium tracking-[0.08em] text-zinc-300 uppercase mb-3"
              >
                EMAIL ADDRESS
              </label>
              <div className="border-b border-zinc-800 focus-within:border-zinc-500 pb-2.5 transition-colors">
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (error) setError('')
                  }}
                  placeholder="you@example.com"
                  className="w-full bg-transparent text-white text-sm tracking-wide placeholder:text-zinc-700 focus:outline-none"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label
                  htmlFor="password"
                  className="block text-[11px] font-medium tracking-[0.08em] text-zinc-300 uppercase"
                >
                  PASSWORD
                </label>
                <a
                  href="#forgot-password"
                  className="text-[11px] text-zinc-400 hover:text-white transition"
                >
                  Forgot?
                </a>
              </div>
              <div className="flex items-center border-b border-zinc-800 focus-within:border-zinc-500 pb-2.5 transition-colors">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (error) setError('')
                  }}
                  placeholder="••••••••"
                  className="w-full bg-transparent text-white text-sm tracking-widest placeholder:text-zinc-700 focus:outline-none pr-3"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="text-[11px] uppercase tracking-wider text-zinc-400 hover:text-white select-none cursor-pointer shrink-0"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-red-400 text-[11px]">{error}</p>
            )}

            <button
              type="submit"
              className="w-full mt-3 bg-white hover:bg-zinc-200 active:scale-[0.99] text-black text-xs font-semibold tracking-[0.14em] uppercase py-4 px-5 rounded-md flex items-center justify-between transition cursor-pointer"
            >
              <span className="w-4" />
              <span>LOGIN</span>
              <span className="text-base leading-none font-normal">&rsaquo;</span>
            </button>
          </form>
        )}

        {/* Footer Legal Text */}
        <p className="mt-7 text-center text-[11px] leading-relaxed text-zinc-500 px-2">
          By continuing, you agree to SNITCH&apos;s{' '}
          <a href="#terms" className="text-zinc-300 underline hover:text-white">
            Terms &amp; Conditions
          </a>{' '}
          and{' '}
          <a href="#privacy" className="text-zinc-300 underline hover:text-white">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  )
}

export default Right