
import { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import DashboardSidebar from '../Components/DashboardSidebar'
import PersonCard from '../Components/PersonCard'
import {
  getAllSkillsApi,
  getAllUsersApi,
  getRequestsApi,
  getUserByIdApi
} from '../services/apiServices'

const box = 'rounded-[18px] border border-[#E8E5DA] bg-white p-6'
const link = 'text-[13px] font-semibold text-[#A8462F] hover:underline'

function Dashboard() {
  const userId = localStorage.getItem('userId')
  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [users, setUsers] = useState([])
  const [skills, setSkills] = useState([])
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  const getList = async (api, setList) => {
    try {
      const response = await api()
      setList(response.data || [])
    } catch (error) {
      console.log('Unable to load data', error)
      setList([])
    }
  }

  const getUser = async () => {
    try {
      const { data } = await getUserByIdApi(userId)

      if (!data) {
        navigate('/login')
        return
      }

      const profileComplete = Boolean(
        data.location?.trim() &&
        data.skillsToTeach?.length > 0 &&
        data.skillsToTeach.every(skill => skill.level) &&
        data.skillsToLearn?.length > 0
      )

      if (!profileComplete) {
        navigate('/profile')
        return
      }

      setUser(data)
    } catch (error) {
      console.log('Unable to load user', error)
      navigate('/login')
    }
  }

  useEffect(() => {
    if (!userId) {
      navigate('/login')
      return
    }

    const fetchDashboardData = async () => {
      setLoading(true)

      await Promise.all([
        getUser(),
        getList(getAllUsersApi, setUsers),
        getList(getAllSkillsApi, setSkills),
        getList(getRequestsApi, setRequests)
      ])

      setLoading(false)
    }

    fetchDashboardData()
  }, [userId])

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F9F7F2] text-lg font-semibold text-[#174C4F]">
        Loading dashboard...
      </div>
    )
  }

  const teachNames = user.skillsToTeach.map(skill => skill.name)

  const suggestions = users.filter(item =>
    String(item.id) !== String(user.id) &&
    item.skillsToLearn?.some(skill => teachNames.includes(skill)) &&
    item.skillsToTeach?.some(skill =>
      (user.skillsToLearn || []).includes(skill.name)
    )
  )

  const userRequests = requests.filter(
    r =>
      String(r.fromUserId) === String(userId) ||
      String(r.toUserId) === String(userId)
  )

  const pending = userRequests.filter(r => r.status === 'pending').length
  const accepted = userRequests.filter(r => r.status === 'accepted').length

  const incoming = requests
    .filter(r => String(r.toUserId) === String(userId))
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    )
    .slice(0, 3)

  const hour = new Date().getHours()
  const greeting =
    hour < 12
      ? 'Good morning'
      : hour < 18
        ? 'Good afternoon'
        : 'Good evening'

  const categoryOf = name =>
    skills.find(skill => skill.name === name)?.category || 'Other'

  const heading = (title, to, label) => (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className="text-2xl font-bold">{title}</h2>
      <NavLink to={to} className={link}>
        {label}
      </NavLink>
    </div>
  )

  const stats = [
    {
      label: 'Skills I teach',
      value: teachNames.length,
      icon: 'graduation-cap',
      background: 'bg-[#F1EBDD]'
    },
    {
      label: 'Skills to learn',
      value: user.skillsToLearn.length,
      icon: 'book-open',
      background: 'bg-[#FCECE6]'
    },
    {
      label: 'Active requests',
      value: pending + accepted,
      icon: 'repeat',
      background: 'bg-[#E9F0ED]'
    }
  ]

  return (
    <div className="min-h-screen flex bg-[#F9F7F2] text-[#174C4F]">
      <DashboardSidebar />

    <main className="flex-1 min-w-0 pb-4 max-[767px]:pb-28">
        <div className="mx-auto w-[92%] max-w-[1150px] space-y-8 py-8 max-[767px]:w-[94%] max-[767px]:space-y-6 max-[767px]:py-5">

          <section className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-[#174C4F] p-8 text-white max-[576px]:p-5">
            <div className="flex-1 basis-[280px]">
              <h1 className="mb-3 text-[clamp(28px,3vw,38px)] font-bold leading-tight">
                {greeting},{' '}
                <span className="text-[#F0A18A]">{user.name}</span>
              </h1>

              <p className="mb-5">
                You have {pending} pending request
                {pending === 1 ? '' : 's'} and {teachNames.length} skill
                {teachNames.length === 1 ? '' : 's'} ready to share.
              </p>

              <div className="flex flex-wrap gap-3">
                <NavLink
                  to="/requests"
                  className="rounded-[10px] bg-[#F0A18A] px-5 py-3 text-sm font-bold text-[#12393B]"
                >
                  View requests
                </NavLink>

                <NavLink
                  to="/explore"
                  className="rounded-[10px] border border-white px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
                >
                  Explore skills
                </NavLink>
              </div>
            </div>

            <img
              src="/dashboard-heroimg.png"
              alt="Two people swapping guitar and coding skills"
              className="h-[180px] w-[240px] rounded-2xl object-cover max-[576px]:hidden"
            />
          </section>

          <section
            aria-label="Your summary"
            className="grid grid-cols-3 gap-4 max-[900px]:grid-cols-2 max-[576px]:grid-cols-1"
          >
            {stats.map((stat, index) => (
              <article
                key={stat.label}
                className={`${box} ${stat.background} border-transparent`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#5C6666]">
                    0{index + 1}
                  </span>

                  <span className="text-sm font-semibold text-[#174C4F]">
                    {stat.icon === 'graduation-cap' && 'Teaching'}
                    {stat.icon === 'book-open' && 'Learning'}
                    {stat.icon === 'repeat' && 'Swapping'}
                  </span>
                </div>

                <span className="mb-1 block text-3xl font-bold">
                  {stat.value}
                </span>

                <h2 className="text-sm font-medium text-[#555F5F]">
                  {stat.label}
                </h2>
              </article>
            ))}
          </section>

          <section>
            {heading(
              'People who could swap with you',
              '/explore',
              'See everyone'
            )}

            <div className="grid grid-cols-3 gap-5 max-[1100px]:grid-cols-2 max-[576px]:grid-cols-1">
              {suggestions.slice(0, 3).map((person, index) => (
                <PersonCard
                  key={person.id}
                  person={person}
                  index={index}
                />
              ))}

              {suggestions.length === 0 && (
                <p className="col-span-full text-sm text-[#5C6666]">
                  No mutual skill matches found yet.
                </p>
              )}
            </div>
          </section>

          <section className="grid grid-cols-2 gap-5 max-[800px]:grid-cols-1">
            <div className={box}>
              {heading('What I can share', '/profile', 'Edit skills')}

              <ul>
                {user.skillsToTeach.map(item => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-3 border-b border-[#EDF0ED] py-3 last:border-b-0"
                  >
                    <div>
                      <h3 className="text-sm font-semibold">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#5C6666]">
                        {categoryOf(item.name)}
                      </p>
                    </div>

                    <span className="rounded-full bg-[#F1EBDD] px-3 py-1 text-xs">
                      {item.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={box}>
              {heading('What I want to learn', '/profile', 'Edit skills')}

              <ul>
                {user.skillsToLearn.map(name => (
                  <li
                    key={name}
                    className="flex items-center justify-between gap-3 border-b border-[#EDF0ED] py-3 last:border-b-0"
                  >
                    <div>
                      <h3 className="text-sm font-semibold">{name}</h3>
                      <p className="text-xs text-[#5C6666]">
                        {categoryOf(name)}
                      </p>
                    </div>

                    <NavLink
                      to="/explore"
                      className="rounded-lg bg-[#F1EBDD] px-4 py-2 text-xs font-semibold text-[#174C4F]"
                    >
                      Find
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section>
            {heading('Swap requests', '/requests', 'See all requests')}

            <div className={box}>
              {incoming.length === 0 && (
                <p className="text-center text-sm text-[#5C6666]">
                  You don't have any incoming swap requests yet.
                </p>
              )}

              {incoming.map(request => {
                const sender = users.find(
                  item =>
                    String(item.id) === String(request.fromUserId)
                )

                return (
                  <div
                    key={request.id}
                    className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF0ED] py-3 last:border-b-0"
                  >
                    <div className="flex items-center gap-3">
                      {sender?.profileImage ? (
                        <img
                          src={sender.profileImage}
                          alt={sender.name}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F1EBDD] text-sm font-bold text-[#174C4F]">
                          {sender?.name?.charAt(0).toUpperCase() || '?'}
                        </div>
                      )}

                      <h3 className="text-sm font-semibold">
                        {sender?.name || 'Unknown user'}
                      </h3>
                    </div>

                    <span className="text-xs">
                      {request.skillOffered} ↔ {request.skillWanted}
                    </span>

                    <span className="rounded-full bg-[#F1EBDD] px-3 py-1 text-xs font-semibold capitalize">
                      {request.status}
                    </span>
                  </div>
                )
              })}
            </div>
          </section>

        </div>
      </main>
    </div>
  )
}

export default Dashboard
