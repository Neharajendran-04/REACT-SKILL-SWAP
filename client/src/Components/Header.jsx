import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FaBars, FaTimes, FaArrowRight } from 'react-icons/fa'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const userId = localStorage.getItem('userId')

  const navLinkStyle = ({ isActive }) =>
    `text-[0.95rem] font-medium transition-colors duration-200 ${
      isActive
        ? 'text-[#E58B73]'
        : 'text-[#174C4F] hover:text-[#E58B73]'
    }`

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="relative z-50 border-b border-[#174C4F]/5 bg-[#F9F7F2]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">

        <NavLink
          to="/"
          onClick={closeMenu}
          className="text-[1.65rem] font-bold tracking-[-1px] text-[#174C4F] no-underline"
        >
          Skill<span className="text-[#E58B73]">Swap</span>
          <span className="ml-1 text-[#E58B73]">.</span>
        </NavLink>

        <div className="hidden items-center gap-9 lg:flex">
          <NavLink to="/" className={navLinkStyle}>
            Home
          </NavLink>

          <NavLink to="/explore" className={navLinkStyle}>
            Explore
          </NavLink>

          <a
            href="/#how-it-works"
            className="text-[0.95rem] font-medium text-[#174C4F] transition-colors duration-200 hover:text-[#E58B73]"
          >
            How It Works
          </a>
        </div>

        <div className="hidden items-center lg:flex">
          <NavLink
            to={userId ? '/dashboard' : '/login'}
            className="group flex items-center gap-2 rounded-full border border-[#174C4F]/20 px-6 py-2.5 text-[0.9rem] font-semibold text-[#174C4F] transition-all duration-300 hover:border-[#174C4F] hover:bg-[#174C4F] hover:text-white"
          >
            {userId ? 'Dashboard' : 'Login'}
            <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
          </NavLink>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-[#174C4F] transition-colors hover:bg-[#174C4F]/10 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <FaTimes size={19} /> : <FaBars size={19} />}
        </button>
      </div>

      {menuOpen && (
        <div className="absolute left-0 top-full w-full border-t border-[#174C4F]/10 bg-[#F9F7F2] px-6 py-6 shadow-lg lg:hidden">
          <div className="flex flex-col gap-5">
            <NavLink to="/" onClick={closeMenu} className={navLinkStyle}>
              Home
            </NavLink>

            <NavLink to="/explore" onClick={closeMenu} className={navLinkStyle}>
              Explore
            </NavLink>

            <a
              href="/#how-it-works"
              onClick={closeMenu}
              className="text-[0.95rem] font-medium text-[#174C4F] hover:text-[#E58B73]"
            >
              How It Works
            </a>

            <div className="border-t border-[#174C4F]/10 pt-5">
              <NavLink
                to={userId ? '/dashboard' : '/login'}
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 rounded-full bg-[#174C4F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#103b3e]"
              >
                {userId ? 'Dashboard' : 'Login'}
                <FaArrowRight className="text-xs" />
              </NavLink>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Header
