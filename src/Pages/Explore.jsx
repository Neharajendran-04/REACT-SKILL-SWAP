import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import Header from '../Components/Header'
import './Explore.css'
import { getAllSkillsApi, getAllUsersApi } from '../services/apiServices'
import { FaBackward, FaForward } from 'react-icons/fa'

function Explore() {
  const [users, setUsers] = useState([])
  const [skills, setSkills] = useState([])
  const [searchKey, setSearchKey] = useState("")
  const [selectedSkill, setSelectedSkill] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)

   const filteredUsers = users.filter(item => {
    const value = searchKey.toLowerCase().trim()

    const matchesSearch =
      !value ||
      item.location?.toLowerCase().includes(value) ||
      item.name?.toLowerCase().includes(value) ||
      item.skillsToTeach?.some(skill =>
        skill.name?.toLowerCase().includes(value)
      )

    const matchesSkill =
      selectedSkill === "All" ||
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
      alert('Somehting went wrong!')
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

 


  return (
    <>
      <Header />

      <main className="explore-page">



        <section className="explore-hero">
          <div className="container">

            <div className="hero-content">

              <div className="hero-copy">

                <p className="explore-label">
                  DISCOVER SKILLS
                </p>

                <h1>
                  Find something
                  <span> worth learning.</span>
                </h1>

                <p className="hero-description">
                  Explore skills shared by people in the SkillSwap
                  community and find someone who can teach you
                  something new.
                </p>

              </div>

              <div className="hero-decoration">

                <span className="circle circle-one"></span>

                <span className="circle circle-two"></span>

                <div className="hero-note">
                  <strong>{users.length}</strong>
                  <span>
                    people sharing
                    <br />
                    their skills
                  </span>
                </div>

              </div>

            </div>

          </div>
        </section>


        {/* Explore Content */}

        <section className="explore-content">
          <div className="container">

            {/* Search + Skill Filters */}

            <div className="explore-tools">

              <div className="explore-search">

                <span className="search-icon">
                  ⌕
                </span>

                <input
                  type="text"
                  placeholder="Search for a skill or person..."
                  value={searchKey}
                  onChange={e => setSearchKey(e.target.value)}
                />

              </div>


              <div className="explore-filters">

                <button
                  type="button"
                  className={`filter-btn ${selectedSkill === "All" ? "active" : ""
                    }`}
                  onClick={() => setSelectedSkill("All")}
                >
                  All
                </button>

                {skills.map(skill => (
                  <button
                    type="button"
                    className={`filter-btn ${selectedSkill === skill.name ? "active" : ""
                      }`}
                    key={skill.name}
                    onClick={() => setSelectedSkill(skill.name)}
                  >
                    {skill.name}
                  </button>
                ))}

              </div>

            </div>



            <div className="results-header">
              <div>
                <p className="results-label">
                  SKILL COMMUNITY
                </p>

                <h2>
                  People you might learn from
                </h2>

              </div>

              <span className="results-count">
                {filteredUsers.length} people
              </span>

            </div>


            <div className="people-list">
              {currentUsers.map((user, index) => (
                <article
                  className="person-row"
                  key={user.id}
                >
                  <div className="person-info">

                    <div className={`person-avatar avatar-${index % 3}`}>
                      {user.name?.[0]?.toUpperCase()}
                    </div>

                    <div>

                      <h3>
                        {user.name}
                      </h3>

                      <p>
                        {user.location || 'Location not added'}
                      </p>

                    </div>

                  </div>


                  {/* Teaches */}

                  <div className="person-column">

                    <span className="column-label">
                      TEACHES
                    </span>

                    <div className="skill-list">

                      {user?.skillsToTeach?.map(skill => (

                        <span
                          key={skill.name}
                        >
                          {skill.name}

                          {skill.level && (
                            <small>
                              {skill.level}
                            </small>
                          )}

                        </span>

                      ))}

                    </div>

                  </div>


                  <div className="person-column">

                    <span className="column-label">
                      WANTS TO LEARN
                    </span>

                    <div className="learn-list">

                      {user?.skillsToLearn?.map(skill => (

                        <span key={skill}>
                          {skill}
                        </span>

                      ))}

                    </div>

                  </div>


                  <NavLink
                      to={`/user/${user.id}`}
                    className="view-profile"
                  >
                    <span>
                      View profile
                    </span>

                    <strong>
                      →
                    </strong>

                  </NavLink>
                 

                </article>

              ))}

            </div>

          </div>
            <div className='d-flex justify-content-center align-items-center gap-2 mt-3'>
            <button className='btn' onClick={() => {setCurrentPage(currentPage - 1)}} disabled = {currentPage === 1}>
              <FaBackward/>
            </button>
            {currentPage} of {totalPages}
            <button className='btn' onClick={() => {setCurrentPage(currentPage + 1)}} disabled = {currentPage === totalPages || totalPages == 0}>
              <FaForward />
            </button>
        </div>
        </section>

      </main>
    </>
  )
}

export default Explore