
import { NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { toast } from 'react-toastify'
import { LuArrowUpDown } from 'react-icons/lu'
import { getUserApi, setUserApi } from '../services/apiServices'

const inputClass =
  'min-h-[52px] w-full rounded-[10px] border border-[#C9C6BA] bg-[#F8F7F2] px-4 text-[0.95rem] text-[#174B4D] outline-none focus:border-[#174B4D] focus:ring-[3px] focus:ring-[#E58B73]/40 disabled:opacity-60'

const labelClass = 'mb-2 block text-[0.9rem] font-semibold'

function Register() {
  const navigate = useNavigate()

  const [user, setUser] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const [passwordError, setPasswordError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = e => {
    const { name, value } = e.target
    const next = { ...user, [name]: value }
    setUser(next)

    if (name === 'password' || name === 'confirmPassword') {
      setPasswordError(
        next.confirmPassword && next.password !== next.confirmPassword
          ? 'Passwords do not match.'
          : ''
      )
    }
  }

  const saveUser = async e => {
    e.preventDefault()

    const name = user.name.trim()
    const email = user.email.trim().toLowerCase()
    const password = user.password
    const confirmPassword = user.confirmPassword

    if (!name || !email || !password || !confirmPassword) {
      toast.error('Please fill in all fields.')
      return
    }

    if (password.length < 8) {
      toast.error('Password must contain at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setPasswordError('Passwords do not match.')
      toast.error('Passwords do not match.')
      return
    }

    setPasswordError('')
    setLoading(true)

    const newUser = {
      name,
      email,
      password,
      credits: 0,
      profileImage: '',
      coverImage: ''
    }

    try {
      const existingUserResponse = await getUserApi(email)

      if (existingUserResponse.data.length > 0) {
        toast.error('This email is already registered. Please sign in.')
        return
      }

      const response = await setUserApi(newUser)

      if (response.status === 201) {
        toast.success('Account created successfully!')
        navigate('/login')
      }
    } catch (error) {
      toast.error('Registration failed. Please try again.')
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
          <h2 className="mb-6 text-[2rem] font-bold">Create account</h2>

          <form onSubmit={saveUser} className="space-y-4">
            <div>
              <label htmlFor="name" className={labelClass}>Full name</label>
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                placeholder="Enter your name"
                value={user.name}
                onChange={handleChange}
                required
                disabled={loading}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>Email address</label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                placeholder="Enter your email"
                value={user.email}
                onChange={handleChange}
                required
                disabled={loading}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="password" className={labelClass}>Password</label>
              <input
                type="password"
                id="password"
                name="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                value={user.password}
                onChange={handleChange}
                required
                minLength={8}
                disabled={loading}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className={labelClass}>Confirm password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                autoComplete="new-password"
                placeholder="Confirm your password"
                value={user.confirmPassword}
                onChange={handleChange}
                required
                disabled={loading}
                className={inputClass}
              />
              {passwordError && (
                <p role="alert" className="mt-2 text-sm text-red-700">
                  {passwordError}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="min-h-14 w-full rounded-[10px] bg-[#174B4D] text-base font-bold text-white transition-colors hover:bg-[#0F3638] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#555F5F]">
            Already have an account?{' '}
            <NavLink to="/login" className="font-bold text-[#174B4D] hover:underline">
              Sign in
            </NavLink>
          </p>
        </div>

      </div>
    </section>
  )
}

export default Register
