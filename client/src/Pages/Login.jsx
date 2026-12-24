
import { NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { toast } from 'react-toastify'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import { LuArrowUpDown } from 'react-icons/lu'
import { loginApi, getUserByIdApi } from '../services/apiServices'

const inputClass =
  'min-h-[52px] w-full rounded-[10px] border border-[#C9C6BA] bg-[#F8F7F2] px-4 text-[0.95rem] text-[#174B4D] outline-none focus:border-[#174B4D] focus:ring-[3px] focus:ring-[#E58B73]/40 disabled:opacity-60'

const labelClass = 'mb-2 block text-[0.9rem] font-semibold'

function Login() {
  const navigate = useNavigate()

  const [details, setDetails] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState('')

  const handleChange = e => {
    setDetails({ ...details, [e.target.name]: e.target.value })
    setLoginError('')
  }

  const handleLogin = async e => {
    e.preventDefault()

    const email = details.email.trim().toLowerCase()
    const password = details.password

    setLoginError('')

    if (!email || !password) {
      setLoginError('Please fill in all fields.')
      return
    }

    setLoading(true)

    try {
      const response = await loginApi(email)

      if (!response.data?.length || response.data[0].password !== password) {
        setLoginError('Incorrect email or password.')
        return
      }

      const userId = response.data[0].id
      localStorage.setItem('userId', userId)

      const userResponse = await getUserByIdApi(userId)
      const user = userResponse.data

      toast.success('Signed in!', { autoClose: 2000 })

      const destination =
        !user.location ||
        !user.skillsToTeach?.length ||
        !user.skillsToLearn?.length
          ? '/profile'
          : '/dashboard'

      await new Promise(resolve => setTimeout(resolve, 2000))

      navigate(destination)
    } catch (error) {
      setLoginError('Unable to sign in. Please try again.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#F8F7F2] px-6 pb-12 pt-24 text-[#174B4D]">

      <NavLink
        to="/"
        className="absolute left-6 top-6 text-[1.65rem] font-bold tracking-[-1px] text-[#174B4D] no-underline sm:left-10"
      >
        Skill<span className="text-[#E58B73]">Swap</span>.
      </NavLink>

      <div className="mx-auto grid w-full max-w-[1100px] items-center gap-16 lg:grid-cols-[1fr_440px]">

        <div className="order-2 mx-auto w-full max-w-[520px] lg:order-1">
          <h1 className="mb-10 text-[clamp(2.4rem,4.5vw,3.4rem)] font-bold leading-[1.1]">
            Start your
            <br />
            <span className="text-[#C95F45]">first swap.</span>
          </h1>

          <div className="flex flex-col items-center gap-3">
            <div className="w-4/5 -rotate-3 self-start rounded-[20px] bg-[#174B4D] p-6 text-white">
              <p className="m-0 text-sm">You teach</p>
              <p className="m-0 text-3xl font-bold">Your skill</p>
              <p className="m-0 mt-2">what you already know</p>
            </div>

            <div
              aria-hidden="true"
              className="flex h-13 w-13 items-center justify-center rounded-full border border-[#DAD7CC] bg-white"
              style={{ width: 52, height: 52 }}
            >
              <LuArrowUpDown size={24} />
            </div>

            <div className="w-4/5 rotate-3 self-end rounded-[20px] bg-[#F0A18A] p-6 text-[#12393B]">
              <p className="m-0 text-sm">You learn</p>
              <p className="m-0 text-3xl font-bold">Something new</p>
              <p className="m-0 mt-2">what you're curious about</p>
            </div>
          </div>
        </div>

        <div className="order-1 mx-auto w-full max-w-[440px] rounded-3xl border border-[#E8E5DA] bg-white p-10 max-sm:p-7 lg:order-2">
          <h2 className="mb-6 text-[2rem] font-bold">Welcome back</h2>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label htmlFor="email" className={labelClass}>Email address</label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                placeholder="Enter your email"
                value={details.email}
                onChange={handleChange}
                required
                disabled={loading}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="password" className={labelClass}>Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={details.password}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className={`${inputClass} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                </button>
              </div>
            </div>

            {loginError && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700"
              >
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="min-h-14 w-full rounded-[10px] bg-[#174B4D] text-base font-bold text-white transition-colors hover:bg-[#0F3638] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#555F5F]">
            Don't have an account?{' '}
            <NavLink to="/register" className="font-bold text-[#174B4D] hover:underline">
              Create one
            </NavLink>
          </p>
        </div>

      </div>
    </section>
  )
}

export default Login
