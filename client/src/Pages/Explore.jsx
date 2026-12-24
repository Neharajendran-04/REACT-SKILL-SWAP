
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import Header from '../Components/Header'
import DashboardSidebar from '../Components/DashboardSidebar'
import { getAllSkillsApi, getAllUsersApi } from '../services/apiServices'
import { FaBackward, FaForward } from 'react-icons/fa'

function Explore() {
  const userId = localStorage.getItem('userId')

  const [users, setUsers] = useState([])
  const [skills, setSkills] = useState([])
  const [searchKey, setSearchKey] = useState('')
  const [selectedSkill, setSelectedSkill] = useState('All')
  const [currentPage, setCurrentPage] = useState(1)

  const avatarThemes = [
    'bg-[#D5E9E5] text-[#174C4F]',
    'bg-[#E58B73] text-white',
    'bg-[#F1EBDD] text-[#174C4F]'
  ]

  const filteredUsers = users.filter(item => {
    if (String(item.id) === String(userId)) return false

    const value = searchKey.toLowerCase().trim()

    const matchesSearch =
      !value ||
      item.location?.toLowerCase().includes(value) ||
      item.name?.toLowerCase().includes(value) ||
      item.skillsToTeach?.some(skill =>
        skill.name?.toLowerCase().includes(value)
      )

    const matchesSkill =
      selectedSkill === 'All' ||
      item.skillsToTeach?.some(skill =>
        skill.name === selectedSkill
      )

    return matchesSearch && matchesSkill
  })

  const usersPerPage = 3
  const lastIndex = currentPage * usersPerPage
  const firstIndex = lastIndex - usersPerPage

  const currentUsers = filteredUsers.slice(firstIndex, lastIndex)
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage)

  const getAllSkills = async () => {
    try {
      const response = await getAllSkillsApi()
      setSkills(response.data)
    } catch (error) {
      console.log('Something went wrong!')
    }
  }

  const getAllUsers = async () => {
    try {
      const response = await getAllUsersApi()
      setUsers(response.data)
    } catch (error) {
      console.log('Something went wrong!')
    }
  }

  useEffect(() => {
    getAllUsers()
    getAllSkills()
  }, [])

  const handleSearch = value => {
    setSearchKey(value)
    setCurrentPage(1)
  }

  const handleSkillFilter = skill => {
    setSelectedSkill(skill)
    setCurrentPage(1)
  }

  return (
    <div className="flex min-h-screen">
      {userId && <DashboardSidebar />}

      <div className="flex-1 min-w-0">
        {!userId && <Header />}

        <main className="min-h-screen bg-[#F8F5EF] pb-4 max-[767px]:pb-28">
          <section className="relative overflow-hidden bg-[#174C4F] text-[#F9F7F2]">
            <div
              aria-hidden="true"
              className="absolute w-[420px] h-[420px] -top-[250px] right-[8%] rounded-full border border-white/[0.12]"
            />

            <div
              aria-hidden="true"
              className="absolute w-[300px] h-[300px] -bottom-[220px] left-[42%] rounded-full bg-[#E58B73]/[0.12]"
            />

            <div className="relative z-[2] w-[90%] max-w-[1140px] mx-auto max-[991px]:w-[92%]">
              <div className="min-h-[360px] flex items-center justify-between py-[4.5rem] max-[991px]:min-h-[320px] max-[991px]:py-16 max-[767px]:min-h-0 max-[767px]:py-14">
                <div className="max-w-[700px]">
                  <p className="mb-4 text-[0.7rem] font-bold tracking-[2px] text-[#E58B73]">
                    DISCOVER SKILLS
                  </p>

                  <h1 className="max-w-[680px] m-0 text-[clamp(3rem,6vw,5.5rem)] leading-[0.98] tracking-[-3px] font-bold max-[991px]:text-[clamp(3rem,7vw,4.5rem)] max-[767px]:text-5xl max-[767px]:tracking-[-2px] max-[480px]:text-[2.5rem]">
                    Find something
                    <span className="block text-[#E58B73]">
                      worth learning.
                    </span>
                  </h1>

                  <p className="max-w-[560px] mt-6 text-[0.95rem] leading-[1.7] text-[#F9F7F2]/70 max-[767px]:text-[0.88rem]">
                    Explore skills shared by people in the SkillSwap
                    community and find someone who can teach you
                    something new.
                  </p>
                </div>

                <div className="relative w-[220px] h-[220px] shrink-0 max-[991px]:scale-[0.85] max-[767px]:hidden">
                  <div className="absolute w-[180px] h-[180px] top-0 right-0 rounded-full border border-white/20" />

                  <div className="absolute w-[100px] h-[100px] right-10 bottom-[10px] rounded-full bg-[#E58B73]" />

                  <div className="absolute right-[55px] top-[65px] w-[110px] h-[110px] flex flex-col items-center justify-center p-4 rounded-full bg-[#F3E7D3] text-center text-[#174C4F]">
                    <strong className="text-[1.8rem] leading-none font-bold">
                      {users.length}
                    </strong>

                    <span className="mt-[0.35rem] text-[0.58rem] leading-[1.3] font-semibold">
                      people sharing
                      <br />
                      their skills
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="py-12 pb-20 max-[767px]:py-10 max-[767px]:pb-8">
            <div className="w-[90%] max-w-[1140px] mx-auto max-[991px]:w-[92%]">
              <div className="mb-[3.2rem] max-[767px]:mb-10">
                <div className="w-full flex items-center px-4 py-[0.95rem] border-b-2 border-[rgba(23,76,79,0.2)] transition-colors duration-200 focus-within:border-[#E58B73]">
                  <span className="mr-[0.7rem] text-[#174C4F] text-2xl leading-none">
                    ⌕
                  </span>

                  <input
                    type="text"
                    placeholder="Search for a skill or person..."
                    value={searchKey}
                    onChange={e => handleSearch(e.target.value)}
                    className="w-full border-none outline-none bg-transparent text-[#174C4F] text-base placeholder:text-[rgba(23,76,79,0.45)]"
                  />
                </div>

                <div className="flex flex-wrap gap-[0.45rem] mt-4 max-[480px]:gap-[0.3rem]">
                  <button
                    type="button"
                    className={`px-[0.85rem] py-[0.45rem] rounded-full border text-[0.74rem] font-semibold cursor-pointer transition-all duration-200 max-[480px]:px-[0.7rem] max-[480px]:py-[0.4rem] max-[480px]:text-[0.7rem] ${
                      selectedSkill === 'All'
                        ? 'bg-[#174C4F] border-[#174C4F] text-[#F9F7F2]'
                        : 'bg-transparent border-[rgba(23,76,79,0.14)] text-[rgba(23,76,79,0.65)] hover:border-[#E58B73] hover:text-[#E58B73]'
                    }`}
                    onClick={() => handleSkillFilter('All')}
                  >
                    All
                  </button>

                  {skills.map(skill => (
                    <button
                      type="button"
                      key={skill.name}
                      className={`px-[0.85rem] py-[0.45rem] rounded-full border text-[0.74rem] font-semibold cursor-pointer transition-all duration-200 max-[480px]:px-[0.7rem] max-[480px]:py-[0.4rem] max-[480px]:text-[0.7rem] ${
                        selectedSkill === skill.name
                          ? 'bg-[#174C4F] border-[#174C4F] text-[#F9F7F2]'
                          : 'bg-transparent border-[rgba(23,76,79,0.14)] text-[rgba(23,76,79,0.65)] hover:border-[#E58B73] hover:text-[#E58B73]'
                      }`}
                      onClick={() => handleSkillFilter(skill.name)}
                    >
                      {skill.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-end justify-between mb-0 pb-4 border-b border-[rgba(23,76,79,0.18)] max-[767px]:flex-col max-[767px]:items-start max-[767px]:gap-[0.4rem]">
                <div>
                  <p className="mb-[0.35rem] text-[#E58B73] text-[0.65rem] font-bold tracking-[1.5px]">
                    SKILL COMMUNITY
                  </p>

                  <h2 className="m-0 text-[#174C4F] text-[1.6rem] font-bold">
                    People you might learn from
                  </h2>
                </div>

                <span className="text-[0.75rem] text-[rgba(23,76,79,0.5)]">
                  {filteredUsers.length} people
                </span>
              </div>

              <div className="w-full">
                {currentUsers.length > 0 ? (
                  currentUsers.map(user => {
                    const avatarTheme =
                      avatarThemes[
                        Math.abs(Number(user.id) || 0) % avatarThemes.length
                      ]

                    return (
                      <article
                        key={user.id}
                        className="grid grid-cols-[1.2fr_1.4fr_1.4fr_auto] items-center gap-8 min-h-[150px] py-[1.7rem] border-b border-[rgba(23,76,79,0.13)] transition-all duration-200 hover:px-4 hover:bg-[rgba(243,231,211,0.45)] max-[991px]:grid-cols-2 max-[991px]:gap-6 max-[767px]:flex max-[767px]:flex-col max-[767px]:items-start max-[767px]:gap-[1.2rem] max-[767px]:py-6 max-[767px]:hover:px-[0.7rem]"
                      >
                        <div className="flex items-center gap-4 max-[767px]:w-full">
                          {user.profileImage ? (
                            <img
                              src={user.profileImage}
                              alt={user.name}
                              className="w-[52px] h-[52px] shrink-0 rounded-full border-2 border-[#F1EBDD] object-cover max-[480px]:w-[46px] max-[480px]:h-[46px]"
                            />
                          ) : (
                            <div
                              className={`${avatarTheme} w-[52px] h-[52px] shrink-0 flex items-center justify-center rounded-full text-base font-bold max-[480px]:w-[46px] max-[480px]:h-[46px]`}
                            >
                              {user.name?.[0]?.toUpperCase() || 'U'}
                            </div>
                          )}

                          <div>
                            <h3 className="m-0 text-[#174C4F] text-base font-bold">
                              {user.name}
                            </h3>

                            <p className="mt-[0.3rem] mb-0 text-[0.72rem] text-[rgba(23,76,79,0.5)]">
                              {user.location || 'Location not added'}
                            </p>
                          </div>
                        </div>

                        <div className="min-w-0 max-[767px]:w-full">
                          <span className="block mb-[0.6rem] text-[rgba(23,76,79,0.45)] text-[0.6rem] font-bold tracking-[1.2px]">
                            TEACHES
                          </span>

                          <div className="flex flex-wrap gap-[0.45rem]">
                            {user?.skillsToTeach?.map(skill => (
                              <span
                                key={skill.name}
                                className="text-[#174C4F] text-[0.8rem] font-semibold after:content-['·'] after:ml-[0.45rem] after:text-[#E58B73] last:after:content-none"
                              >
                                {skill.name}

                                {skill.level && (
                                  <small className="block mt-[0.2rem] text-[0.6rem] font-medium text-[rgba(23,76,79,0.45)]">
                                    {skill.level}
                                  </small>
                                )}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="min-w-0 max-[767px]:w-full">
                          <span className="block mb-[0.6rem] text-[rgba(23,76,79,0.45)] text-[0.6rem] font-bold tracking-[1.2px]">
                            WANTS TO LEARN
                          </span>

                          <div className="flex flex-wrap gap-[0.45rem]">
                            {user?.skillsToLearn?.map(skill => (
                              <span
                                key={skill}
                                className="text-[#174C4F] text-[0.8rem] font-semibold after:content-['·'] after:ml-[0.45rem] after:text-[#E58B73] last:after:content-none"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        <NavLink
                          to={`/user/${user.id}`}
                          className="flex items-center gap-[0.7rem] text-[#174C4F] no-underline text-[0.75rem] font-bold whitespace-nowrap transition-all duration-200 hover:gap-4 hover:text-[#E58B73] max-[991px]:justify-self-start max-[767px]:w-full max-[767px]:justify-between max-[767px]:pt-3 max-[767px]:border-t max-[767px]:border-[rgba(23,76,79,0.1)]"
                        >
                          <span>View profile</span>
                          <strong className="text-[#E58B73] text-[1.1rem] font-normal">
                            →
                          </strong>
                        </NavLink>
                      </article>
                    )
                  })
                ) : (
                  <div className="py-12 text-center text-[#718080]">
                    <h3 className="text-lg font-semibold text-[#174C4F]">
                      No people found
                    </h3>
                    <p className="mt-2 text-sm">
                      Try another search or select a different skill.
                    </p>
                  </div>
                )}
              </div>

              {totalPages > 0 && (
                <div className="flex items-center justify-center gap-3 mt-8">
                  <button
                    type="button"
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#174C4F] text-white transition-colors hover:bg-[#E58B73] hover:text-[#174C4F] disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-[#174C4F] disabled:hover:text-white"
                    aria-label="Previous page"
                  >
                    <FaBackward />
                  </button>

                  <span className="text-sm font-semibold text-[#174C4F]">
                    {currentPage} of {totalPages}
                  </span>

                  <button
                    type="button"
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#174C4F] text-white transition-colors hover:bg-[#E58B73] hover:text-[#174C4F] disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-[#174C4F] disabled:hover:text-white"
                    aria-label="Next page"
                  >
                    <FaForward />
                  </button>
                </div>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default Explore
