import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Header from '../Components/Header'
import { getRequestsApi, getUserByIdApi, sendRequestApi } from '../services/apiServices'
import './UserProfile.css'


function UserProfile() {

  const loggedInUserId = localStorage.getItem("userId")
  const [loggedInUser, setLoggedInUser] = useState(null)
  const { userId } = useParams()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showRequestModal, setShowRequestModal] = useState(false)
  const [selectedSkillOffered, setSelectedSkillOffered] = useState("")
  const [selectedSkillWanted, setSelectedSkillWanted] = useState("")

  const getUser = async () => {
    try {
      const response = await getUserByIdApi(userId)
      setUser(response.data)
    } catch (error) {
      console.log("Unable to load user profile", error)
    } finally {
      setLoading(false)
    }
  }

  const getLoggedInUser = async () => {
    try {
      const response = await getUserByIdApi(loggedInUserId)
      setLoggedInUser(response.data)
    } catch (error) {
      console.log("Unable to load user profile", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getUser()
     getLoggedInUser()
  }, [userId])

 const handleRequest = async () => {

  if (!selectedSkillOffered || !selectedSkillWanted) {
    alert("Please select both skills.")
    return
  }

  const requestData = {
    fromUserId: loggedInUserId,
    toUserId: userId,
    skillOffered: selectedSkillOffered,
    skillWanted: selectedSkillWanted,
    status: "pending"
  }

  try {

    const response = await getRequestsApi()
    const requests = response.data

    const alreadyExists = requests.some(request =>
      request.fromUserId === loggedInUserId &&
      request.toUserId === userId &&
      request.skillOffered === selectedSkillOffered &&
      request.skillWanted === selectedSkillWanted &&
      request.status === "pending"
    )

    if (alreadyExists) {
      alert("You already sent this request.")
      return
    }

    await sendRequestApi(requestData)

    alert("Request sent successfully!")

    setShowRequestModal(false)
    setSelectedSkillOffered("")
    setSelectedSkillWanted("")

  } catch (error) {
    console.log("Request error:", error)
    alert("Request failed.")
  }
}

  if (loading) {
    return (
      <>
        <Header />

        <main className="user-profile-page">
          <p>Loading profile...</p>
        </main>
      </>
    )
  }


  if (!user) {
    return (
      <>
        <Header />

        <main className="user-profile-page">
          <h2>User not found</h2>
        </main>
      </>
    )
  }


  return (
    <>
      <Header />

      <main className="user-profile-page">

        <section className="user-profile-cover">
          <img
            src={user.coverImage || "/profile-cover.png"}
            alt="Profile cover"
          />
        </section>


        <section className="user-profile-header">

          <div className="user-profile-avatar">

            {user.profileImage ? (
              <img
                src={user.profileImage}
                alt={user.name}
              />
            ) : (
              <div className="avatar-fallback">
                {user.name?.charAt(0).toUpperCase() || "U"}
              </div>
            )}

          </div>


          <div className="user-profile-info">

            <h1>{user.name}</h1>

            <p>
              {user.location || "Location not added"}
            </p>

          </div>


          <button className="send-request-btn"  onClick={() => setShowRequestModal(true)}>
            Send Request
          </button>

        </section>


        {/* Profile Content */}

        <section className="user-profile-content">

          {/* About */}

          {user.bio && (
            <div className="user-profile-section">

              <p className="profile-eyebrow">
                ABOUT
              </p>

              <p className="profile-bio">
                {user.bio}
              </p>

            </div>
          )}


          {/* Skills I Teach */}

          <div className="user-profile-section">

            <p className="profile-eyebrow">
              SKILLS I TEACH
            </p>

            <div className="profile-skill-list">

              {user.skillsToTeach?.length > 0 ? (

                user.skillsToTeach.map((skill) => (

                  <span
                    className="profile-skill-tag"
                    key={skill.name}
                  >
                    {skill.name}

                    {skill.level && (
                      <small>
                        {skill.level}
                      </small>
                    )}
                  </span>

                ))

              ) : (
                <p>No teaching skills added.</p>
              )}

            </div>

          </div>


          {/* Skills I Want To Learn */}

          <div className="user-profile-section">

            <p className="profile-eyebrow">
              SKILLS I WANT TO LEARN
            </p>

            <div className="profile-skill-list">

              {user.skillsToLearn?.length > 0 ? (

                user.skillsToLearn.map((skill) => (

                  <span
                    className="profile-skill-tag"
                    key={skill}
                  >
                    {skill}
                  </span>

                ))

              ) : (
                <p>No learning skills added.</p>
              )}

            </div>

          </div>


          {user.availability && (
            <div className="user-profile-section">

              <p className="profile-eyebrow">
                AVAILABILITY
              </p>

              <p className="profile-detail">
                {user.availability}
              </p>

            </div>
          )}

        </section>
        {showRequestModal && (
  <div className="request-modal-overlay">
    <div className="request-modal">

      <button
        className="request-modal-close"
        onClick={() => setShowRequestModal(false)}
      >
        ×
      </button>

      <h2>Send Skill Swap Request</h2>

      <p className="request-modal-subtitle">
        Choose what you can teach and what you want to learn.
      </p>

      <div className="request-field">
        <label>You Can Teach</label>

        <select
          value={selectedSkillOffered}
          onChange={(e) => setSelectedSkillOffered(e.target.value)}
        >
          <option value="">Select a skill</option>

          {
            loggedInUser?.skillsToTeach?.map(skill => (
               <option key={skill.name} value={skill.name}>
      {skill.name}
    </option>
            ))
          }
        </select>
      </div>

      <div className="request-swap-icon">
        ↕
      </div>

      <div className="request-field">
        <label>You Want To Learn</label>

        <select
          value={selectedSkillWanted}
          onChange={(e) => setSelectedSkillWanted(e.target.value)}
        >
          <option value="">Select a skill</option>

          {user?.skillsToTeach?.map((skill) => (
            <option key={skill.name} value={skill.name}>
              {skill.name}
            </option>
          ))}
        </select>
      </div>

      <div className="request-preview">
        <p>
          You teach:
          <strong>
            {selectedSkillOffered || "Not selected"}
          </strong>
        </p>

        <p>
          You learn:
          <strong>
            {selectedSkillWanted || "Not selected"}
          </strong>
        </p>
      </div>

      <div className="request-modal-actions">
        <button
          className="cancel-request-btn"
          onClick={() => setShowRequestModal(false)}
        >
          Cancel
        </button>

        <button
          className="confirm-request-btn"
          onClick={handleRequest}
        >
          Send Request
        </button>
      </div>

    </div>
  </div>
)}

      </main>
    </>
  )
}

export default UserProfile