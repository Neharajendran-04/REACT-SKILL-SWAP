import { NavLink } from 'react-router-dom'

function Footer() {
  const userId = localStorage.getItem('userId')

  const linkStyle =
    'text-[0.9rem] text-[#5C6666] no-underline transition-colors duration-200 hover:text-[#E58B73]'

  const headingStyle =
    'mb-5 text-[0.78rem] font-bold uppercase tracking-[1.5px] text-[#174C4F]'

  return (
    <footer className="bg-[#F3E7D3] px-5 pb-6 pt-16 text-[#174C4F] sm:px-8 lg:px-10 lg:pt-[4.5rem]">

      <div className="mx-auto w-full max-w-7xl">

        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[5fr_2fr_2fr_3fr] lg:gap-10">

          <div className="col-span-2 lg:col-span-1">

            <NavLink
              to="/"
              className="mb-4 inline-block text-[1.7rem] font-bold tracking-[-1px] text-[#174C4F] no-underline"
            >
              Skill<span className="text-[#E58B73]">Swap</span>
              <span className="text-[#E58B73]">.</span>
            </NavLink>

            <p className="mb-6 max-w-[340px] text-[0.93rem] leading-[1.8] text-[#5C6666]">
              Learn something new. Teach what you know.
              Connect with people who want to swap skills.
            </p>

            <NavLink
              to={userId ? '/explore' : '/register'}
              className="group inline-flex items-center gap-2 border-b-2 border-[#E58B73] pb-1 text-[0.9rem] font-bold text-[#174C4F] no-underline transition-colors hover:text-[#E58B73]"
            >
              {userId ? 'Explore skills' : 'Start swapping'}
              <span className="text-[#E58B73] transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </NavLink>

          </div>

          <div>
            <h3 className={headingStyle}>Explore</h3>

            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              <li>
                <NavLink
                  to="/"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className={linkStyle}
                >
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink to="/explore" className={linkStyle}>
                  Explore Skills
                </NavLink>
              </li>

              <li>
                <a href="/#how-it-works" className={linkStyle}>
                  How It Works
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={headingStyle}>Account</h3>

            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {userId ? (
                <>
                  <li>
                    <NavLink to="/dashboard" className={linkStyle}>
                      Dashboard
                    </NavLink>
                  </li>

                  <li>
                    <NavLink to="/profile" className={linkStyle}>
                      My Profile
                    </NavLink>
                  </li>

                  <li>
                    <NavLink to="/requests" className={linkStyle}>
                      My Requests
                    </NavLink>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <NavLink to="/login" className={linkStyle}>
                      Login
                    </NavLink>
                  </li>

                  <li>
                    <NavLink to="/register" className={linkStyle}>
                      Register
                    </NavLink>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h3 className={headingStyle}>SkillSwap</h3>

            <p className="m-0 max-w-[250px] text-[0.9rem] leading-[1.8] text-[#5C6666]">
              A simple way to exchange knowledge,
              discover new skills, and learn from each other.
            </p>
          </div>

        </div>

        <div className="mt-16 flex items-center justify-between gap-4 border-t border-[#174C4F]/15 pt-5 max-sm:mt-10 max-sm:flex-col max-sm:items-start">

          <p className="m-0 text-[0.76rem] text-[#6B7473]">
            © 2026 SkillSwap. Built for learning and sharing.
          </p>

          <div className="flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[1px] text-[#174C4F]">
            <span>Learn</span>
            <span className="text-[#E58B73]">•</span>
            <span>Teach</span>
            <span className="text-[#E58B73]">•</span>
            <span>Swap</span>
          </div>

        </div>

      </div>
    </footer>
  )
}

export default Footer
