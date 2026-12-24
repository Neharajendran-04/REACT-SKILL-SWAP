
import { useEffect, useState, useCallback } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { getUserByIdApi, getRequestsApi } from '../services/apiServices'
import { FaSignOutAlt } from 'react-icons/fa'

function DashboardSidebar() {
  const navigate = useNavigate()
  const location = useLocation()
  const userId = localStorage.getItem('userId')

  const [user, setUser] = useState(null)
  const [pendingCount, setPendingCount] = useState(0)

  const avatarThemes = [
    'bg-[#D5E9E5] text-[#174C4F]',
    'bg-[#E58B73] text-white',
    'bg-[#F1EBDD] text-[#174C4F]'
  ]

  const avatarTheme = avatarThemes[
    Math.abs(Number(user?.id) || 0) % avatarThemes.length
  ]

  const fetchSidebarData = useCallback(async () => {
    if (!userId) return

    try {
      const [userResponse, requestsResponse] = await Promise.all([
        getUserByIdApi(userId),
        getRequestsApi()
      ])

      const currentUser = userResponse.data
      const requests = requestsResponse.data || []

      setUser(currentUser)

      const incomingPendingRequests = requests.filter(
        request =>
          String(request.toUserId) === String(userId) &&
          request.status === 'pending'
      )

      setPendingCount(incomingPendingRequests.length)
    } catch (error) {
      console.error('Error fetching sidebar data:', error)
    }
  }, [userId])

  useEffect(() => {
    if (!userId) {
      navigate('/login')
      return
    }

    fetchSidebarData()

    const handleRequestsUpdated = () => {
      fetchSidebarData()
    }

    window.addEventListener('requestsUpdated', handleRequestsUpdated)

    return () => {
      window.removeEventListener('requestsUpdated', handleRequestsUpdated)
    }
  }, [userId, navigate, location.pathname, fetchSidebarData])

  const handleLogout = () => {
    localStorage.removeItem('userId')
    navigate('/login')
  }

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 w-full px-3 py-3 mb-1
    text-sm font-medium rounded-lg no-underline
    transition-all duration-200
    ${
      isActive
        ? 'bg-[#174C4F] text-[#F9F7F2]'
        : 'text-[#174C4F] hover:bg-[#E58B73]/[0.12] hover:translate-x-[2px]'
    }`

  const userName = user?.name || 'User'
  const initials = userName.trim().charAt(0).toUpperCase()

  return (
    <aside className="
      w-[250px] min-h-screen bg-[#F9F7F2]
      border-r border-[#174C4F]/[0.12]
      flex flex-col flex-shrink-0
      px-5 py-8 sticky top-0
      max-[991px]:w-[220px]
      max-[991px]:px-4 max-[991px]:py-6
      max-[767px]:w-full
      max-[767px]:min-h-0
      max-[767px]:relative
      max-[767px]:border-r-0
      max-[767px]:border-b
      max-[767px]:px-4
      max-[767px]:py-4
    ">
      <div className="
        px-2 pb-8 border-b border-[#174C4F]/10
        max-[767px]:pb-4
      ">
        <NavLink
          to="/"
          className="
            text-[#174C4F] no-underline
            text-[1.6rem] font-bold tracking-[-0.6px]
            max-[991px]:text-[1.4rem]
          "
        >
          Skill<span className="text-[#E58B73]">Swap</span>
        </NavLink>

        <p className="mt-1 text-xs text-[#174C4F]/55">
          Learn • Teach • Grow
        </p>
      </div>

      <nav className="
        pt-7
        max-[767px]:pt-4
        max-[767px]:flex
        max-[767px]:flex-wrap
        max-[767px]:gap-1
      ">
        <p className="
          text-[0.68rem] font-bold tracking-[1.2px]
          text-[#174C4F]/50
          ml-2.5 mb-3
          max-[767px]:w-full
        ">
          MENU
        </p>

        <NavLink to="/dashboard" className={linkClass}>
          <span className="w-5 text-center text-base">◉</span>
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/explore" className={linkClass}>
          <span className="w-5 text-center text-base">✦</span>
          <span>Explore Skills</span>
        </NavLink>

        <NavLink to="/profile" className={linkClass}>
          <span className="w-5 text-center text-base">♡</span>
          <span>My Profile</span>
        </NavLink>

        <NavLink to="/requests" className={linkClass}>
          <span className="w-5 text-center text-base">⇄</span>
          <span>Swap Requests</span>

          {pendingCount > 0 && (
            <span className="
              ml-auto min-w-[22px] h-[22px]
              flex items-center justify-center
              bg-[#E58B73] text-[#174C4F]
              rounded-full text-[0.7rem] font-bold
            ">
              {pendingCount}
            </span>
          )}
        </NavLink>
      </nav>

      <div className="
        mt-7 px-2.5 py-5
        border-t border-b border-[#174C4F]/10
        max-[767px]:hidden
      ">
        <p className="
          text-[0.68rem] font-bold tracking-[1.2px]
          text-[#174C4F]/50 mb-3
        ">
          YOUR SKILLS
        </p>

        {user?.skillsToTeach?.length > 0 ? (
          user.skillsToTeach.map((skill, index) => (
            <div
              key={`${skill.name}-${index}`}
              className="
                flex items-center gap-2.5
                text-[#174C4F] text-[0.82rem]
                mb-3 last:mb-0
              "
            >
              <span className="
                w-[7px] h-[7px] rounded-full
                bg-[#E58B73] flex-shrink-0
              " />
              {skill.name}
            </div>
          ))
        ) : (
          <p className="text-[#174C4F]/55 text-xs">
            No skills added yet
          </p>
        )}
      </div>

      <div className="
        mt-auto pt-6
        max-[767px]:mt-4
        max-[767px]:pt-4
        max-[767px]:border-t
        max-[767px]:border-[#174C4F]/10
        max-[767px]:flex
        max-[767px]:items-center
        max-[767px]:justify-between
      ">
        <NavLink
          to="/profile"
          className="
            flex items-center gap-3 p-3
            text-[#174C4F] no-underline
            rounded-lg transition-colors duration-200
            hover:bg-[#174C4F]/[0.05]
          "
        >
          {user?.profileImage ? (
            <img
              src={user.profileImage}
              alt={userName}
              className="w-[38px] h-[38px] rounded-full object-cover flex-shrink-0"
            />
          ) : (
            <div className={`w-[38px] h-[38px] rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${avatarTheme}`}>
              {initials}
            </div>
          )}

          <div className="flex flex-col min-w-0">
            <strong className="text-[#174C4F] text-[0.85rem] truncate">
              {userName}
            </strong>

            <span className="text-[#174C4F]/55 text-[0.7rem]">
              View profile
            </span>
          </div>
        </NavLink>

        <button
          type="button"
          onClick={handleLogout}
          className="
            w-full flex items-center gap-3
            mt-3 px-3 py-2.5
            bg-transparent border-0
            text-[#174C4F]/65 text-[0.82rem]
            text-left rounded-lg cursor-pointer
            transition-all duration-200
            hover:bg-[#E58B73]/[0.12]
            hover:text-[#174C4F]
            max-[767px]:w-auto
            max-[767px]:mt-0
          "
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </aside>
  )
}

export default DashboardSidebar
