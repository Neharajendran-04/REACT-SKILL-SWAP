import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import DashboardSidebar from '../Components/DashboardSidebar'
import './Dashboard.css'
import { getAllSkillsApi, getAllUsersApi, getUserByIdApi } from '../services/apiServices'
import PersonCard from '../Components/PersonCard'

function Dashboard() {
  const userId = localStorage.getItem('userId')

  const [user, setUser] = useState(null)
  const [users, setUsers] = useState(null)
  const [loading, setLoading] = useState(true)
  const [suggestions, setSuggestions] = useState([])
  const [skills, setSkills] = useState([])

  const getAllUsers = async () => {
    try {
      const response = await getAllUsersApi()
      setUsers(response.data)
    } catch (error) {
      console.log("Unable to load user", error)
    }
  }

  const getUser = async () => {
    try {
      const response = await getUserByIdApi(userId)
      setUser(response.data)
    } catch (error) {
      console.log("Unable to load user", error)
    } finally {
      setLoading(false)
    }
  }
  const getSuggestedUsers = () => {
      const teachNames = user.skillsToTeach.map(skill => skill.name)
    setSuggestions(users.filter(item => item.id !== user.id && (item?.skillsToLearn?.some(item => teachNames.includes(item)) || item?.skillsToTeach?.some(item => user?.skillsToLearn.includes(item.name)))))

  }

  const getAllSkills = async() => {
    try{
      const response =  await getAllSkillsApi()
    setSkills(response.data)
    }catch(error){
      alert('Somehting went wrong!')
    }
  }


  useEffect(() => {
    if (userId) {
      getUser()
    }
    getAllUsers()
    getAllSkills()
  }, [userId])
  useEffect(() => {
    if (user && users) {
      getSuggestedUsers()
    }
  }, [user, users])


  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }


  if (loading) {
    return (
      <div className="dashboard-loading">
        Loading dashboard...
      </div>
    )
  }


  return (
    <div className="dashboard-layout">
      <DashboardSidebar />
      <main className="dashboard-main">
        <div className="dashboard-container">
          <section className="dashboard-hero">
            <div className="dashboard-hero-content">
              <h1 className="dashboard-title">
                {getGreeting()},{' '}
                <span>
                  {user?.name}.
                </span>
              </h1>

              <p className="dashboard-hero-text">
                Trade what you know for what you want to learn.
                {user?.skillsToTeach?.length > 0
                  ? ` You have ${user.skillsToTeach.length} skill${user.skillsToTeach.length > 1 ? 's' : ''} ready to share.`
                  : ' Add skills to start sharing.'
                }
              </p>

              <div className="dashboard-hero-actions">
                <NavLink
                  to="/explore"
                  className="dashboard-primary-btn"
                >
                  Explore skills
                </NavLink>

                <NavLink
                  to="/profile"
                  className="dashboard-secondary-btn"
                >
                  View my profile
                </NavLink>
              </div>
            </div>


            <div className="dashboard-hero-visual">
              <div
                className="hero-blob"
                aria-hidden="true"
              ></div>


              <div className="hero-image-card">

                <img
                  src="/dashboard-heroimg.png"
                  alt="Two people swapping guitar and coding skills"
                />

              </div>


              <div className="hero-floating-card hero-match-card">
                <span
                  className="floating-icon"
                  aria-hidden="true"
                >
                  ↔
                </span>

                <div>

                  <small>
                    Good match
                  </small>

                  <strong>
                    Guitar ↔ JavaScript
                  </strong>

                </div>

              </div>


              <div className="hero-floating-card hero-skill-card">

                <span
                  className="floating-plus"
                  aria-hidden="true"
                >
                  +
                </span>

                <div>

                  <small>
                    New skill
                  </small>

                  <strong>
                    Photography
                  </strong>

                </div>

              </div>

            </div>

          </section>

          <section
            className="dashboard-stats"
            aria-label="Your summary"
          >

            <article className="stat-card stat-white">
              <div
                className="stat-icon"
                aria-hidden="true"
              >
                ⌘
              </div>

              <div className="stat-content">
                <span className="stat-number">
                  {user?.skillsToTeach?.length || 0}
                </span>

                <h2>
                  Skills I teach
                </h2>

                <p>
                 {user?.skillsToTeach?.map(skill => skill.name).join(', ') ||
  'No skills added'}
                </p>
              </div>
            </article>


            <article className="stat-card stat-sand">
              <div
                className="stat-icon"
                aria-hidden="true"
              >
                ✦
              </div>


              <div className="stat-content">
                <span className="stat-number">
                  {user?.skillsToLearn?.length || 0}
                </span>

                <h2>
                  Skills I want
                </h2>

                <p>

                  {user?.skillsToLearn?.join(', ') ||
                    'No skills added'}

                </p>
              </div>
            </article>

            <article className="stat-card stat-teal">
              <div
                className="stat-icon"
                aria-hidden="true"
              >
                ↔
              </div>

              <div className="stat-content">
                <span className="stat-number">
                  2
                </span>

                <h2>
                  Active requests
                </h2>

                <p>
                  1 pending, 1 accepted
                </p>
              </div>
            </article>

            <article className="stat-card stat-coral">
              <div
                className="stat-icon"
                aria-hidden="true"
              >
                ⏱
              </div>


              <div className="stat-content">
                <span className="stat-number">
                  {user?.credits || 0}
                </span>
                <h2>
                  Time credits
                </h2>
                <p>
                  Teach 1 hour, earn 1 hour
                </p>
              </div>
            </article>
          </section>

          <section className="dashboard-section-heading">
            <h2>
              People who could swap with you
            </h2>

            <NavLink to="/explore">
              See everyone
            </NavLink>

          </section>
          <div className="people-grid">
            {suggestions?.slice(0, 3).map((person, index) => (
              <PersonCard key={person.id} person={person} index={index} />
            ))}
          </div>
          <section className="dashboard-bottom">
            <div className="skills-panel">
              <div className="panel-heading">
                <h2>
                  What I can share
                </h2>

                <NavLink to="/profile">
                  Edit skills
                </NavLink>

              </div>


              <ul className="large-skill-list">
                {
                 user?.skillsToTeach?.map(item => {
                  const skillDataTeach = skills.find(skill => skill.name === item.name)
                    return(
                        <li className="large-skill" key={item.name}>
                  <span
                    className="skill-icon skill-icon-sand"
                    aria-hidden="true"
                  >
                    &lt;/&gt;
                  </span>

                  <div>
                    <h3>
                      {item.name || 'No skill added'}
                    </h3>

                    <p>
                      {skillDataTeach?.category || 'Other'}
                    </p>
                  </div>

                  <span className="level">
                    <span
                      className="level-meter"
                      aria-hidden="true"
                    >

                      <i className="on"></i>
                      <i className="on"></i>
                      <i></i>

                    </span>

                    {item.level}

                  </span>

                </li>
                    )
})
                   
                }

              </ul>


              <NavLink
                to="/profile"
                className="add-skill"
              >
                Add another skill
              </NavLink>

            </div>



            <div className="learn-panel">
              <h2>
                What I want to learn
              </h2>

              <ul className="learn-list">
                {user?.skillsToLearn?.map(item => {
                  const skillDataLearn = skills.find(skill => skill.name === item)
                  
                 return (
                   <li className="learn-item" key={item}>
                  <div>
                    <h3>
                      {item || 'No skill added'}
                    </h3>

                    <p>
                      {skillDataLearn?.category || 'Other'}
                    </p>

                  </div>


                  <NavLink
                    to="/explore"
                    className="learn-go"
                  >
                    Find
                  </NavLink>

                </li>
                 )
})}
                

              </ul>

            </div>


          </section>

          <section className="recent-section">
            <div className="dashboard-section-heading">
              <h2>
                Swap requests
              </h2>

              <NavLink to="/requests">
                See all requests
              </NavLink>

            </div>

            <div className="requests-panel">
              <div className="request-row">
                <div className="avatar avatar-teal">
                  AS
                </div>


                <div className="request-info">
                  <h3>
                    Asha Menon
                  </h3>

                  <p>
                    Wants to swap skills with you
                  </p>

                </div>


                <div className="request-swap">

                  <span>
                    Guitar
                  </span>

                  <strong aria-hidden="true">
                    ↔
                  </strong>

                  <span>
                    JavaScript
                  </span>

                </div>


                <span className="request-status pending">
                  Pending
                </span>

              </div>



              <div className="request-row">

                <div className="avatar avatar-coral">
                  RM
                </div>


                <div className="request-info">

                  <h3>
                    Rahul Mathew
                  </h3>

                  <p>
                    Accepted your swap request
                  </p>

                </div>


                <div className="request-swap">

                  <span>
                    Photography
                  </span>

                  <strong aria-hidden="true">
                    ↔
                  </strong>

                  <span>
                    UI / UX
                  </span>

                </div>


                <span className="request-status accepted">
                  Accepted
                </span>

              </div>


            </div>

          </section>


        </div>

      </main>

    </div>

  )
}

export default Dashboard