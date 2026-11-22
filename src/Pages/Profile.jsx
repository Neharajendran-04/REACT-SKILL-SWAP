import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardSidebar from '../Components/DashboardSidebar'
import './Profile.css'
import {
  getAllSkillsApi,
  getUserByIdApi,
  updateUserApi
} from '../services/apiServices'
import { FaCamera } from 'react-icons/fa'

function Profile() {

  const navigate = useNavigate()

  const userId = localStorage.getItem('userId')

  const [user, setUser] = useState(null)

  const [showProfileModal, setShowProfileModal] = useState(false)

  const [photoModal, setPhotoModal] = useState(null)

  const [availableSkills, setAvailableSkills] = useState([])

  const [remainingData, setRemainingData] = useState({
    location: "",
    bio: "",
    skillsToTeach: [],
    skillsToLearn: [],
    availability: ""
  })

  const [profileStep, setProfileStep] = useState(1)

  const [loading, setLoading] = useState(true)


  // Get all skills
  const getSkills = async () => {
    try {
      const response = await getAllSkillsApi()
      setAvailableSkills(response.data)
    } catch (error) {
      console.log("Unable to load skills", error)
    }
  }


  // Get current user
  const getUser = async () => {
    try {
      const response = await getUserByIdApi(userId)

      const currentUser = response.data

      setUser(currentUser)

      setRemainingData({
        location: currentUser.location || "",
        bio: currentUser.bio || "",
        skillsToTeach: currentUser.skillsToTeach || [],
        skillsToLearn: currentUser.skillsToLearn || [],
        availability: currentUser.availability || ""
      })

      const isProfileComplete =
        currentUser.location &&
        currentUser.skillsToTeach?.length > 0 &&
        currentUser.skillsToTeach.every(skill => skill.level) &&
        currentUser.skillsToLearn?.length > 0

      if (!isProfileComplete) {
        setShowProfileModal(true)
      }

    } catch (error) {
      console.log("Unable to load profile", error)
    } finally {
      setLoading(false)
    }
  }


  // Load user and skills
  useEffect(() => {
    if (userId) {
      getUser()
      getSkills()
    }
  }, [userId])


  // Select / remove teaching skill
  const handleSkillsToTeach = (skill) => {

    setRemainingData((prev) => {

      const alreadySelected = prev.skillsToTeach.some(
        item => item.name === skill.name
      )

      if (alreadySelected) {
        return {
          ...prev,
          skillsToTeach: prev.skillsToTeach.filter(
            item => item.name !== skill.name
          )
        }
      }

      return {
        ...prev,
        skillsToTeach: [
          ...prev.skillsToTeach,
          {
            name: skill.name,
            level: ""
          }
        ]
      }
    })
  }


  // Select / remove learning skill
  const handleSkillsToLearn = (skill) => {

    setRemainingData((prev) => ({

      ...prev,

      skillsToLearn: prev.skillsToLearn.includes(skill.name)
        ? prev.skillsToLearn.filter(
            item => item !== skill.name
          )
        : [
            ...prev.skillsToLearn,
            skill.name
          ]

    }))
  }


  // Continue from step 1
  const handleContinue = () => {

    if (profileStep === 1) {

      if (remainingData.skillsToTeach.length === 0) {
        alert("Please select at least one skill you can teach.")
        return
      }

      const missingLevel = remainingData.skillsToTeach.some(
        item => !item.level
      )

      if (missingLevel) {
        alert("Please select a level for every skill you teach.")
        return
      }

      if (remainingData.skillsToLearn.length === 0) {
        alert("Please select at least one skill you want to learn.")
        return
      }

      setProfileStep(2)
    }
  }


  // Save profile
  const saveProfile = async () => {

    if (remainingData.location.trim() === "") {
      alert("Please enter your location to continue!")
      return
    }

    try {

      const response = await updateUserApi(
        userId,
        remainingData
      )

      if (response.status === 200) {

        setUser({
          ...user,
          ...remainingData
        })

        setShowProfileModal(false)

        navigate('/dashboard')

      } else {

        alert("Something went wrong. Please try again!")

      }

    } catch (error) {

      console.log(error)

      alert("Something went wrong. Please try again!")

    }
  }


  // Go back to step 1
  const handleBack = () => {
    setProfileStep(1)
  }


  // Change profile / cover photo
  const handlePhotoChange = async (e, type) => {

    const file = e.target.files[0]

    if (!file) return

    try {

      const formData = new FormData()

      formData.append("file", file)
      formData.append("upload_preset", "my-resume")

      const result = await fetch(
        "https://api.cloudinary.com/v1_1/ub2zzewy/image/upload",
        {
          method: "POST",
          body: formData
        }
      )

      const serverData = await result.json()

      const url = serverData.secure_url

      console.log("Cloudinary URL:", url)


      if (type === "profile") {

        await updateUserApi(userId, {
          profileImage: url
        })

      }


      if (type === "cover") {

        await updateUserApi(userId, {
          coverImage: url
        })

      }


      const response = await getUserByIdApi(userId)

      if (response.status === 200) {
        setUser(response.data)
      }

      setPhotoModal(null)

    } catch (error) {

      console.log(error)

    }
  }


  // Remove profile / cover photo
  const handleRemovePhoto = async (type) => {

    try {

      if (type === "profile") {

        await updateUserApi(userId, {
          profileImage: ""
        })

      }


      if (type === "cover") {

        await updateUserApi(userId, {
          coverImage: ""
        })

      }


      const response = await getUserByIdApi(userId)

      if (response.status === 200) {
        setUser(response.data)
      }

      setPhotoModal(null)

    } catch (error) {

      console.log(error)

    }
  }


  // Loading screen
  if (loading) {

    return (
      <div className="profile-layout">

        <DashboardSidebar />

        <main className="profile-main">

          <div className="profile-loading">
            Loading profile...
          </div>

        </main>

      </div>
    )
  }


  return (

    <div className="profile-layout">

      <DashboardSidebar />

      <main className="profile-main">

        <section className="profile-content">


          {/* ================= PROFILE HERO ================= */}

          <div className="profile-hero">


            {/* Cover */}

            <div className="profile-cover">

              <img
                src={user?.coverImage || "/profile-cover.png"}
                alt="Profile cover"
              />

              <button
                className="cover-camera-btn"
                onClick={() => setPhotoModal("cover")}
              >
                <FaCamera />
              </button>

            </div>


            {/* Profile Image */}

            <div className="profile-image-wrapper">

              {user?.profileImage ? (

                <img
                  src={user.profileImage}
                  alt={user.name}
                  className="profile-avatar"
                />

              ) : (

                <div className="profile-avatar">

                  {user?.name?.charAt(0).toUpperCase() || "U"}

                </div>

              )}


              <button
                className="profile-camera-btn"
                onClick={() => setPhotoModal("profile")}
              >
                <FaCamera />
              </button>

            </div>


            {/* Name + Edit */}

            <div className="profile-user-row">

              <div className="profile-name">

                <h2>
                  {user?.name || "User"}
                </h2>

                <span>✓</span>

              </div>


              <button
                className="profile-edit-btn"
                onClick={() => {
                  setProfileStep(1)
                  setShowProfileModal(true)
                }}
              >
                Edit Profile
              </button>

            </div>


            {/* Location */}

            <p className="profile-location">

              📍 {user?.location || "Location not added"}

            </p>


            {/* Bio */}

            <p className="profile-bio">

              {user?.bio || "Tell others a little about yourself."}

            </p>

          </div>


          {/* ================= SKILLS I TEACH ================= */}

          <div className="profile-section">

            <div className="profile-section-heading">

              <p className="profile-eyebrow">
                WHAT I SHARE
              </p>

              <h2>
                Skills I Teach
              </h2>

            </div>


            <div className="profile-display-skills">

              {user?.skillsToTeach?.length > 0 ? (

                user.skillsToTeach.map((skill) => (

                  <span
                    className="profile-skill-tag"
                    key={skill.name}
                  >
                    {skill.name} — {skill.level}
                  </span>

                ))

              ) : (

                <p className="empty-profile-text">
                  No teaching skills added yet.
                </p>

              )}

            </div>

          </div>


          {/* ================= SKILLS I WANT ================= */}

          <div className="profile-section">

            <div className="profile-section-heading">

              <p className="profile-eyebrow">
                WHAT I WANT
              </p>

              <h2>
                Skills I Want to Learn
              </h2>

            </div>


            <div className="profile-display-skills">

              {user?.skillsToLearn?.length > 0 ? (

                user.skillsToLearn.map((skill) => (

                  <span
                    className="profile-skill-tag"
                    key={skill}
                  >
                    {skill}
                  </span>

                ))

              ) : (

                <p className="empty-profile-text">
                  No learning skills added yet.
                </p>

              )}

            </div>

          </div>


          {/* ================= PROFILE DETAILS ================= */}

          <div className="profile-section profile-details-section">

            <div>

              <p className="profile-eyebrow">
                AVAILABILITY
              </p>

              <h3>
                {user?.availability || "Not added yet"}
              </h3>

            </div>


            <div>

              <p className="profile-eyebrow">
                EMAIL
              </p>

              <h3>
                {user?.email}
              </h3>

            </div>

          </div>


        </section>

      </main>


      {/* ================= PROFILE MODAL ================= */}

      {showProfileModal && (

        <div className="profile-modal-overlay">

          <div className="profile-modal">


            <div className="profile-modal-header">

              <div>

                <p className="profile-eyebrow">

                  {user
                    ? "EDIT YOUR PROFILE"
                    : "COMPLETE YOUR PROFILE"
                  }

                </p>

                <h2>

                  {profileStep === 1
                    ? "What can you share?"
                    : "Tell us about yourself."
                  }

                </h2>

              </div>


              <button
                type="button"
                className="profile-modal-close"
                onClick={() => setShowProfileModal(false)}
              >
                ×
              </button>

            </div>


            {/* Progress */}

            <div className="onboarding-progress">

              <div
                className={`progress-step ${
                  profileStep >= 1
                    ? "active"
                    : ""
                }`}
              >

                <span>
                  1
                </span>

                Skills

              </div>


              <div
                className={`progress-line ${
                  profileStep === 2
                    ? "filled"
                    : ""
                }`}
              ></div>


              <div
                className={`progress-step ${
                  profileStep === 2
                    ? "active"
                    : ""
                }`}
              >

                <span>
                  2
                </span>

                About You

              </div>

            </div>


            {/* ================= STEP 1 ================= */}

            {profileStep === 1 && (

              <div className="onboarding-section">

                <p className="onboarding-description">

                  Choose the skills you can teach and the skills
                  you would like to learn.

                </p>


                {/* Teaching Skills */}

                <div className="onboarding-field">

                  <label>
                    Skills I can teach
                  </label>


                  <div className="skill-chip-list">

                    {availableSkills.map((skill) => {

                      const selectedSkill =
                        remainingData.skillsToTeach.find(
                          item => item.name === skill.name
                        )


                      return (

                        <div
                          key={`teach-${skill.id}`}
                          className="skill-selection"
                        >


                          <button
                            type="button"
                            onClick={() =>
                              handleSkillsToTeach(skill)
                            }
                            className={`skill-chip ${
                              selectedSkill
                                ? "selected"
                                : ""
                            }`}
                          >

                            {skill.name}

                          </button>


                          {selectedSkill && (

                            <select
                              className="skill-level-select"
                              value={selectedSkill.level}
                              onChange={(e) => {

                                setRemainingData((prev) => ({

                                  ...prev,

                                  skillsToTeach:
                                    prev.skillsToTeach.map(item =>

                                      item.name === skill.name

                                        ? {
                                            ...item,
                                            level: e.target.value
                                          }

                                        : item

                                    )

                                }))

                              }}
                            >

                              <option value="">
                                Select level
                              </option>

                              <option value="Beginner">
                                Beginner
                              </option>

                              <option value="Intermediate">
                                Intermediate
                              </option>

                              <option value="Advanced">
                                Advanced
                              </option>

                            </select>

                          )}

                        </div>

                      )

                    })}

                  </div>

                </div>


                {/* Learning Skills */}

                <div className="onboarding-field">

                  <label>
                    Skills I want to learn
                  </label>


                  <div className="skill-chip-list">

                    {availableSkills.map((skill) => (

                      <button
                        type="button"
                        key={`learn-${skill.id}`}
                        onClick={() =>
                          handleSkillsToLearn(skill)
                        }
                        className={`skill-chip ${
                          remainingData.skillsToLearn.includes(
                            skill.name
                          )
                            ? "selected"
                            : ""
                        }`}
                      >

                        {skill.name}

                      </button>

                    ))}

                  </div>

                </div>

              </div>

            )}


            {/* ================= STEP 2 ================= */}

            {profileStep === 2 && (

              <div className="onboarding-section">

                <p className="onboarding-description">

                  Add a few details so people can understand
                  who you are and when you are available.

                </p>


                {/* Location */}

                <div className="onboarding-field">

                  <label htmlFor="location">
                    Location
                  </label>

                  <input
                    id="location"
                    type="text"
                    value={remainingData.location}
                    onChange={(e) =>
                      setRemainingData({
                        ...remainingData,
                        location: e.target.value
                      })
                    }
                    placeholder="Eg: Kochi, Kerala"
                    required
                  />

                </div>


                {/* Bio */}

                <div className="onboarding-field">

                  <label htmlFor="bio">

                    Bio <span>(optional)</span>

                  </label>


                  <textarea
                    id="bio"
                    rows="4"
                    value={remainingData.bio}
                    onChange={(e) =>
                      setRemainingData({
                        ...remainingData,
                        bio: e.target.value
                      })
                    }
                    placeholder="Tell others a little about yourself..."
                  />

                </div>


                {/* Availability */}

                <div className="onboarding-field">

                  <label htmlFor="availability">

                    Availability <span>(optional)</span>

                  </label>


                  <input
                    id="availability"
                    type="text"
                    value={remainingData.availability}
                    onChange={(e) =>
                      setRemainingData({
                        ...remainingData,
                        availability: e.target.value
                      })
                    }
                    placeholder="Eg: Evenings & weekends"
                  />

                </div>

              </div>

            )}


            {/* Footer */}

            <div className="onboarding-footer">

              {profileStep === 2 ? (

                <button
                  type="button"
                  className="onboarding-back-btn"
                  onClick={handleBack}
                >
                  ← Back
                </button>

              ) : (

                <span></span>

              )}


              <button
                type="button"
                className="profile-modal-primary-btn"
                onClick={
                  profileStep === 1
                    ? handleContinue
                    : saveProfile
                }
              >

                {profileStep === 1
                  ? "Continue →"
                  : "Save Profile"
                }

              </button>

            </div>

          </div>

        </div>

      )}


      {/* ================= PHOTO MODAL ================= */}

      {photoModal && (

        <div className="photo-modal-overlay">

          <div className="photo-modal">


            <h3>

              {photoModal === "profile"
                ? "Profile Photo"
                : "Cover Photo"
              }

            </h3>


            {/* Current Photo */}

            {photoModal === "profile" ? (

              user?.profileImage ? (

                <img
                  src={user.profileImage}
                  alt="Profile"
                  className="photo-modal-image"
                />

              ) : (

                <div className="photo-modal-placeholder">

                  {user?.name?.charAt(0).toUpperCase() || "U"}

                </div>

              )

            ) : (

              <img
                src={
                  user?.coverImage ||
                  "/profile-cover.png"
                }
                alt="Cover"
                className="photo-modal-cover"
              />

            )}


            {/* Photo Actions */}

            <div className="photo-modal-actions">


              <label className="change-photo-btn">

                Change Photo

                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) =>
                    handlePhotoChange(
                      e,
                      photoModal
                    )
                  }
                />

              </label>


              <button
                className="remove-photo-btn"
                onClick={() =>
                  handleRemovePhoto(photoModal)
                }
              >
                Remove Photo
              </button>


              <button
                className="cancel-photo-btn"
                onClick={() =>
                  setPhotoModal(null)
                }
              >
                Cancel
              </button>


            </div>

          </div>

        </div>

      )}

    </div>
  )
}

export default Profile