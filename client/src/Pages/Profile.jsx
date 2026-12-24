
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardSidebar from '../Components/DashboardSidebar'
import {
  getAllSkillsApi,
  getUserByIdApi,
  updateUserApi,
  addSkillApi
} from '../services/apiServices'
import { FaCamera, FaPlus, FaTimes } from 'react-icons/fa'

function Profile() {
  const navigate = useNavigate()
  const userId = localStorage.getItem('userId')

  const [user, setUser] = useState(null)
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [photoModal, setPhotoModal] = useState(null)
  const [availableSkills, setAvailableSkills] = useState([])
  const [isProfileComplete, setIsProfileComplete] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [pendingTeachSkill, setPendingTeachSkill] = useState(null)

  const [showAddSkill, setShowAddSkill] = useState(false)
  const [newSkillName, setNewSkillName] = useState('')
  const [newSkillCategory, setNewSkillCategory] = useState('')
  const [customCategory, setCustomCategory] = useState('')
  const [isAddingSkill, setIsAddingSkill] = useState(false)

  const [remainingData, setRemainingData] = useState({
    name: '',
    location: '',
    bio: '',
    skillsToTeach: [],
    skillsToLearn: [],
    availability: ''
  })

  const [profileStep, setProfileStep] = useState(1)
  const [loading, setLoading] = useState(true)

  const avatarThemes = [
    'bg-[#D5E9E5] text-[#174C4F]',
    'bg-[#E58B73] text-white',
    'bg-[#F1EBDD] text-[#174C4F]'
  ]

  const avatarTheme =
    avatarThemes[Math.abs(Number(user?.id) || 0) % avatarThemes.length]

  const categories = [
    'Programming',
    'Design',
    'Creative',
    'Music',
    'Languages',
    'Business',
    'Communication',
    'Other'
  ]

  const getSkills = async () => {
    try {
      const response = await getAllSkillsApi()
      setAvailableSkills(response.data)
    } catch (error) {
      console.log('Unable to load skills', error)
    }
  }

  const getUser = async () => {
    try {
      const response = await getUserByIdApi(userId)
      const currentUser = response.data

      setUser(currentUser)

      setRemainingData({
        name: currentUser.name || '',
        location: currentUser.location || '',
        bio: currentUser.bio || '',
        skillsToTeach: currentUser.skillsToTeach || [],
        skillsToLearn: currentUser.skillsToLearn || [],
        availability: currentUser.availability || ''
      })

      const profileComplete = Boolean(
        currentUser.location?.trim() &&
        currentUser.skillsToTeach?.length > 0 &&
        currentUser.skillsToTeach.every(skill => skill.level) &&
        currentUser.skillsToLearn?.length > 0
      )

      setIsProfileComplete(profileComplete)

      if (!profileComplete) {
        setShowProfileModal(true)
      }
    } catch (error) {
      console.log('Unable to load profile', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (userId) {
      getUser()
      getSkills()
    } else {
      setLoading(false)
      navigate('/login')
    }
  }, [userId])

  const handleAddSkill = async () => {
  const skillName = newSkillName.trim()
  const category =
    newSkillCategory === 'Other'
      ? customCategory.trim()
      : newSkillCategory

  if (!skillName) {
    toast.error('Please enter a skill name.')
    return
  }

  if (!category) {
    toast.error('Please select or enter a category.')
    return
  }

  const alreadyExists = availableSkills.some(
    skill => skill.name.trim().toLowerCase() === skillName.toLowerCase()
  )

  if (alreadyExists) {
    toast.error('This skill already exists. Please select it from the list.')
    return
  }

  try {
    setIsAddingSkill(true)

    const response = await addSkillApi({
      name: skillName,
      category
    })

    const addedSkill = response.data

    setAvailableSkills(prev => [...prev, addedSkill])

    setNewSkillName('')
    setNewSkillCategory('')
    setCustomCategory('')
    setShowAddSkill(false)

    toast.success('Skill added successfully! You can now select it.')
  } catch (error) {
    console.log('Unable to add skill:', error)
    toast.error('Unable to add skill. Please try again.')
  } finally {
    setIsAddingSkill(false)
  }
}

  const handleSkillsToTeach = skill => {
    const alreadySelected = remainingData.skillsToTeach.some(
      item => item.name === skill.name
    )

    if (alreadySelected) {
      setRemainingData(prev => ({
        ...prev,
        skillsToTeach: prev.skillsToTeach.filter(
          item => item.name !== skill.name
        )
      }))
      return
    }

    setPendingTeachSkill(prev =>
      prev === skill.name ? null : skill.name
    )
  }

  const handleTeachLevelChange = (skillName, level) => {
    if (!level) return

    setRemainingData(prev => ({
      ...prev,
      skillsToTeach: [
        ...prev.skillsToTeach,
        { name: skillName, level }
      ]
    }))

    setPendingTeachSkill(null)
  }

  const handleSkillsToLearn = skill => {
    setRemainingData(prev => ({
      ...prev,
      skillsToLearn: prev.skillsToLearn.includes(skill.name)
        ? prev.skillsToLearn.filter(item => item !== skill.name)
        : [...prev.skillsToLearn, skill.name]
    }))
  }

  const handleContinue = () => {
    if (remainingData.skillsToTeach.length === 0) {
      alert('Please select at least one skill you can teach.')
      return
    }

    if (remainingData.skillsToLearn.length === 0) {
      alert('Please select at least one skill you want to learn.')
      return
    }

    setPendingTeachSkill(null)
    setProfileStep(2)
  }

  const saveProfile = async () => {
    const updatedData = {
      ...remainingData,
      name: remainingData.name.trim(),
      location: remainingData.location.trim(),
      bio: remainingData.bio.trim(),
      availability: remainingData.availability.trim()
    }

    if (!updatedData.name) {
      alert('Please enter your name.')
      return
    }

    if (!updatedData.location) {
      alert('Please enter your location to continue!')
      return
    }

    try {
      const response = await updateUserApi(userId, updatedData)

      if (response.status === 200) {
        setUser(prev => ({
          ...prev,
          ...updatedData
        }))

        setRemainingData(updatedData)
        setIsProfileComplete(true)
        setShowProfileModal(false)
        setPendingTeachSkill(null)
        navigate('/dashboard')
      } else {
        alert('Something went wrong. Please try again!')
      }
    } catch (error) {
      console.log(error)
      alert('Something went wrong. Please try again!')
    }
  }

  const handlePhotoChange = async (e, type) => {
    const file = e.target.files[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image.')
      e.target.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Image size should be less than 5 MB.')
      e.target.value = ''
      return
    }

    try {
      setIsUploading(true)

      const formData = new FormData()
      formData.append('file', file)
      formData.append('upload_preset', 'my-resume')

      const result = await fetch(
        'https://api.cloudinary.com/v1_1/ub2zzewy/image/upload',
        {
          method: 'POST',
          body: formData
        }
      )

      const serverData = await result.json()

      if (!result.ok || !serverData.secure_url) {
        throw new Error(serverData.error?.message || 'Image upload failed')
      }

      const field = type === 'profile' ? 'profileImage' : 'coverImage'
      const url = serverData.secure_url

      await updateUserApi(userId, { [field]: url })

      setUser(prev => ({
        ...prev,
        [field]: url
      }))

      setPhotoModal(null)
    } catch (error) {
      console.log('Photo upload failed:', error)
      alert('Unable to upload photo. Please try again.')
    } finally {
      setIsUploading(false)
      e.target.value = ''
    }
  }

  const handleRemovePhoto = async type => {
    try {
      const field = type === 'profile' ? 'profileImage' : 'coverImage'

      await updateUserApi(userId, { [field]: '' })

      setUser(prev => ({
        ...prev,
        [field]: ''
      }))

      setPhotoModal(null)
    } catch (error) {
      console.log(error)
      alert('Unable to remove photo. Please try again.')
    }
  }

  const inputClass =
    'w-full rounded-xl border border-[#DDD9CE] bg-white px-4 py-3.5 text-sm text-[#174C4F] outline-none transition placeholder:text-[#A3AAA6] focus:border-[#174C4F] focus:ring-4 focus:ring-[#174C4F]/10'

  const labelClass =
    'mb-2.5 block text-sm font-semibold text-[#174C4F]'

  const modalPrimaryClass =
    'rounded-full bg-[#174C4F] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#E58B73] hover:text-[#174C4F] disabled:cursor-not-allowed disabled:opacity-50'

  const selectedChipClass =
    'border-[#174C4F] !bg-[#174C4F] !text-white shadow-[0_4px_12px_rgba(23,76,79,0.15)]'

  const skillChipClass =
    'rounded-full border border-[#DED9CF] bg-white px-4 py-2.5 text-sm font-medium text-[#174C4F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#174C4F] hover:bg-[#F1F6F2]'

  const levelSelectClass =
    'w-[155px] cursor-pointer appearance-none rounded-xl border border-[#B9CEC4] bg-[#F1F6F2] px-4 py-3 pr-9 text-xs font-semibold text-[#174C4F] shadow-sm outline-none transition focus:border-[#174C4F] focus:ring-4 focus:ring-[#174C4F]/10'

  const teachCount = user?.skillsToTeach?.length || 0
  const learnCount = user?.skillsToLearn?.length || 0

  if (loading) {
    return (
      <div className="flex min-h-screen bg-[#F8F7F2]">
        <DashboardSidebar />
        <main className="flex min-w-0 flex-1 items-center justify-center pb-24">
          <div className="text-sm font-medium text-[#174C4F]">
            Loading your profile...
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-[#F8F7F2]">
      <DashboardSidebar />

      <main className="min-w-0 flex-1 pb-28">
        <div className="relative h-[300px] overflow-hidden bg-[#174C4F] max-[650px]:h-[220px]">
          <img
            src={user?.coverImage || '/profile-cover.png'}
            alt="Profile cover"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#102F31]/80 via-[#174C4F]/35 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102F31]/30 to-transparent" />

          <div className="absolute bottom-7 left-[60px] max-[900px]:left-[30px] max-[650px]:bottom-5 max-[650px]:left-5">
            <p className="mt-2 max-w-[400px] text-sm text-white/75">
              Show the community what you know and what you want to discover.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPhotoModal('cover')}
            className="absolute right-7 top-7 flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-4 py-3 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-[#174C4F] max-[650px]:right-4 max-[650px]:top-4"
          >
            <FaCamera />
            <span className="max-[450px]:hidden">Edit cover</span>
          </button>
        </div>

<div className="mx-auto w-full max-w-[1450px] px-[60px] pb-16 max-[1100px]:px-[35px] max-[650px]:px-5 max-[767px]:pb-28">          <section className="relative -mt-[75px] mb-10 rounded-[24px] border border-[#EAE5DB] bg-white p-7 shadow-[0_15px_45px_rgba(23,76,79,0.07)] max-[650px]:p-5">
            <div className="flex items-end justify-between gap-6 max-[800px]:flex-col max-[800px]:items-start">
              <div className="flex items-end gap-6 max-[650px]:flex-col max-[650px]:items-start max-[650px]:gap-4">
                <div className="relative -mt-[95px] shrink-0 max-[650px]:-mt-[80px]">
                  {user?.profileImage ? (
                    <img
                      src={user.profileImage}
                      alt={user.name}
                      className="h-[155px] w-[155px] rounded-full border-[7px] border-white bg-white object-cover shadow-lg max-[650px]:h-[125px] max-[650px]:w-[125px]"
                    />
                  ) : (
                    <div className={`flex h-[155px] w-[155px] items-center justify-center rounded-full border-[7px] border-white text-5xl font-bold shadow-lg max-[650px]:h-[125px] max-[650px]:w-[125px] ${avatarTheme}`}>
                      {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setPhotoModal('profile')}
                    className="absolute bottom-2 right-2 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-[#E58B73] text-[#174C4F] transition hover:scale-110 hover:bg-[#174C4F] hover:text-white"
                  >
                    <FaCamera />
                  </button>
                </div>

                <div className="pb-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-[30px] font-bold tracking-tight text-[#174C4F] max-[650px]:text-[25px]">
                      {user?.name || 'User'}
                    </h2>

                    {isProfileComplete && (
                      <span className="rounded-full bg-[#E5F1EB] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#35765B]">
                        Profile complete
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-[#788582]">
                    {user?.location ? `⌖ ${user.location}` : 'Location not added yet'}
                  </p>

                  <p className="mt-3 max-w-[520px] text-sm leading-6 text-[#687879]">
                    {user?.bio || 'Add a short introduction to let others know more about you.'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setRemainingData({
                    name: user?.name || '',
                    location: user?.location || '',
                    bio: user?.bio || '',
                    skillsToTeach: user?.skillsToTeach || [],
                    skillsToLearn: user?.skillsToLearn || [],
                    availability: user?.availability || ''
                  })
                  setProfileStep(1)
                  setPendingTeachSkill(null)
                  setShowAddSkill(false)
                  setShowProfileModal(true)
                }}
                className="flex shrink-0 items-center gap-2 rounded-full bg-[#174C4F] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#E58B73] hover:text-[#174C4F] max-[800px]:self-start"
              >
                Edit Profile
              </button>
            </div>
          </section>

          <section className="mb-10 grid grid-cols-3 gap-5 max-[800px]:grid-cols-1">
            <div className="group rounded-[20px] border border-[#EAE5DB] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[1.5px] text-[#788582]">
                  Skills I teach
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5EFEB] text-lg text-[#174C4F]">
                  ↗
                </span>
              </div>
              <h3 className="text-4xl font-bold text-[#174C4F]">
                {teachCount.toString().padStart(2, '0')}
              </h3>
              <p className="mt-2 text-xs text-[#929B97]">
                Skills you can share with others
              </p>
            </div>

            <div className="group rounded-[20px] border border-[#EAE5DB] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[1.5px] text-[#788582]">
                  Skills I want
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBEAE4] text-lg text-[#B66D58]">
                  ↗
                </span>
              </div>
              <h3 className="text-4xl font-bold text-[#174C4F]">
                {learnCount.toString().padStart(2, '0')}
              </h3>
              <p className="mt-2 text-xs text-[#929B97]">
                Skills you are looking to explore
              </p>
            </div>

            <div className="group rounded-[20px] border border-[#EAE5DB] bg-[#174C4F] p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[1.5px] text-white/65">
                  Profile status
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-lg text-[#F0A18A]">
                  ✦
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white">
                {isProfileComplete ? 'Complete' : 'In progress'}
              </h3>
              <p className="mt-2 text-xs text-white/60">
                {isProfileComplete
                  ? 'Your profile is ready to connect.'
                  : 'Add your details to complete your profile.'}
              </p>
            </div>
          </section>

          <section className="mb-10 grid grid-cols-2 gap-6 max-[800px]:grid-cols-1">
            <div className="rounded-[22px] border border-[#EAE5DB] bg-white p-7 max-[650px]:p-5">
              <div className="mb-7 flex items-center justify-between gap-3">
                <div>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#E58B73]">
                    WHAT I SHARE
                  </p>
                  <h2 className="text-[25px] font-bold text-[#174C4F]">
                    Skills I Teach
                  </h2>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E5EFEB] text-xl text-[#174C4F]">
                  ↗
                </span>
              </div>

              {user?.skillsToTeach?.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {user.skillsToTeach.map(skill => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-[#DDE8E2] bg-[#F1F6F2] px-4 py-3"
                    >
                      <p className="text-sm font-semibold text-[#174C4F]">
                        {skill.name}
                      </p>
                      <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[#81958A]">
                        {skill.level}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl bg-[#F8F7F2] p-5 text-sm text-[#788582]">
                  No teaching skills added yet.
                </p>
              )}
            </div>

            <div className="rounded-[22px] border border-[#EAE5DB] bg-white p-7 max-[650px]:p-5">
              <div className="mb-7 flex items-center justify-between gap-3">
                <div>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#E58B73]">
                    WHAT I WANT
                  </p>
                  <h2 className="text-[25px] font-bold text-[#174C4F]">
                    Skills to Learn
                  </h2>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FBEAE4] text-xl text-[#B66D58]">
                  ✧
                </span>
              </div>

              {user?.skillsToLearn?.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {user.skillsToLearn.map(skill => (
                    <span
                      key={skill}
                      className="rounded-xl border border-[#F0DDD4] bg-[#FCF3EF] px-4 py-3 text-sm font-semibold text-[#805B50]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl bg-[#F8F7F2] p-5 text-sm text-[#788582]">
                  No learning skills added yet.
                </p>
              )}
            </div>
          </section>

          <section className="rounded-[22px] border border-[#EAE5DB] bg-white p-7 max-[650px]:p-5">
            <div className="mb-7">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#E58B73]">
                PERSONAL DETAILS
              </p>
              <h2 className="text-[25px] font-bold text-[#174C4F]">
                A little more about me
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-6 max-[650px]:grid-cols-1">
              <div className="rounded-xl bg-[#F8F7F2] p-5">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[1.5px] text-[#89928D]">
                  Location
                </p>
                <p className="text-sm font-semibold text-[#174C4F]">
                  {user?.location || 'Not added yet'}
                </p>
              </div>

              <div className="rounded-xl bg-[#F8F7F2] p-5">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[1.5px] text-[#89928D]">
                  Availability
                </p>
                <p className="text-sm font-semibold text-[#174C4F]">
                  {user?.availability || 'Not added yet'}
                </p>
              </div>

              <div className="rounded-xl bg-[#F8F7F2] p-5">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[1.5px] text-[#89928D]">
                  Email address
                </p>
                <p className="break-all text-sm font-semibold text-[#174C4F]">
                  {user?.email || 'Not available'}
                </p>
              </div>

              <div className="rounded-xl bg-[#F8F7F2] p-5">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[1.5px] text-[#89928D]">
                  About me
                </p>
                <p className="text-sm leading-6 text-[#5C6666]">
                  {user?.bio || 'No introduction added yet.'}
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {showProfileModal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#102F31]/65 p-5 backdrop-blur-sm">
          <div className="max-h-[calc(100vh-40px)] w-full max-w-[720px] overflow-y-auto rounded-[26px] bg-[#FAF9F5] shadow-[0_25px_80px_rgba(0,0,0,0.25)]">
            <div className="relative overflow-hidden bg-[#174C4F] px-9 py-9 text-white max-[650px]:px-6 max-[650px]:py-7">
              <div className="absolute -right-12 -top-20 h-52 w-52 rounded-full border-[35px] border-white/[0.05]" />
              <p className="relative mb-3 text-[10px] font-bold uppercase tracking-[2.5px] text-[#F0A18A]">
                {isProfileComplete ? 'UPDATE YOUR DETAILS' : 'WELCOME TO SKILLSWAP'}
              </p>

              <h2 className="relative max-w-[500px] text-3xl font-bold leading-tight max-[650px]:text-2xl">
                {profileStep === 1
                  ? 'What knowledge can you share?'
                  : 'Let the community know you.'}
              </h2>

              <p className="relative mt-3 max-w-[480px] text-sm leading-6 text-white/65">
                {profileStep === 1
                  ? 'Choose the skills you can teach and the ones you want to learn.'
                  : 'Add a few details to make your profile feel complete.'}
              </p>

              {isProfileComplete && (
                <button
                  type="button"
                  onClick={() => {
                    setPendingTeachSkill(null)
                    setShowAddSkill(false)
                    setShowProfileModal(false)
                  }}
                  className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-white hover:text-[#174C4F]"
                >
                  ×
                </button>
              )}
            </div>

            <div className="px-9 pt-7 max-[650px]:px-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${profileStep === 1 ? 'bg-[#174C4F] text-white' : 'bg-[#DDE9E2] text-[#174C4F]'}`}>
                    01
                  </span>
                  <span className="text-xs font-semibold text-[#174C4F]">
                    Skills
                  </span>
                </div>

                <div className="h-px flex-1 bg-[#DED9CF]" />

                <div className="flex items-center gap-2">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${profileStep === 2 ? 'bg-[#174C4F] text-white' : 'bg-[#EEEAE2] text-[#9A9A94]'}`}>
                    02
                  </span>
                  <span className={`text-xs font-semibold ${profileStep === 2 ? 'text-[#174C4F]' : 'text-[#9A9A94]'}`}>
                    About you
                  </span>
                </div>
              </div>
            </div>

            {profileStep === 1 && (
              <div className="px-9 py-7 max-[650px]:px-6">
                <div className="mb-8">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <label className={labelClass}>
                        Skills I can teach
                      </label>
                      <p className="text-xs text-[#89928D]">
                        Select a skill, then choose your experience level.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowAddSkill(prev => !prev)}
                      className="flex items-center gap-2 rounded-full border border-[#174C4F] px-4 py-2.5 text-xs font-semibold text-[#174C4F] transition hover:bg-[#174C4F] hover:text-white"
                    >
                      {showAddSkill ? <FaTimes /> : <FaPlus />}
                      {showAddSkill ? 'Close' : 'Add a skill'}
                    </button>
                  </div>

                  {showAddSkill && (
                    <div className="mb-6 rounded-2xl border border-[#DDE8E2] bg-[#F1F6F2] p-5">
                      <h3 className="mb-1 text-sm font-bold text-[#174C4F]">
                        Add a new skill
                      </h3>
                      <p className="mb-4 text-xs leading-5 text-[#788582]">
                        Can't find your skill? Add it to the SkillSwap community.
                      </p>

                      <div className="space-y-4">
                        <div>
                          <label htmlFor="newSkillName" className={labelClass}>
                            Skill name
                          </label>
                          <input
                            id="newSkillName"
                            type="text"
                            value={newSkillName}
                            onChange={e => setNewSkillName(e.target.value)}
                            placeholder="Eg: 3D Modelling"
                            maxLength={50}
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label htmlFor="newSkillCategory" className={labelClass}>
                            Category
                          </label>
                          <select
                            id="newSkillCategory"
                            value={newSkillCategory}
                            onChange={e => {
                              setNewSkillCategory(e.target.value)
                              setCustomCategory('')
                            }}
                            className={inputClass}
                          >
                            <option value="">Select a category</option>
                            {categories.map(category => (
                              <option key={category} value={category}>
                                {category}
                              </option>
                            ))}
                          </select>
                        </div>

                        {newSkillCategory === 'Other' && (
                          <div>
                            <label htmlFor="customCategory" className={labelClass}>
                              Enter category
                            </label>
                            <input
                              id="customCategory"
                              type="text"
                              value={customCategory}
                              onChange={e => setCustomCategory(e.target.value)}
                              placeholder="Enter a category"
                              maxLength={40}
                              className={inputClass}
                            />
                          </div>
                        )}

                        <div className="flex flex-wrap justify-end gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              setShowAddSkill(false)
                              setNewSkillName('')
                              setNewSkillCategory('')
                              setCustomCategory('')
                            }}
                            disabled={isAddingSkill}
                            className="rounded-full border border-[#D5D2C9] px-5 py-3 text-xs font-semibold text-[#5C6666] transition hover:bg-white"
                          >
                            Cancel
                          </button>

                          <button
                            type="button"
                            onClick={handleAddSkill}
                            disabled={isAddingSkill}
                            className="rounded-full bg-[#174C4F] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#E58B73] hover:text-[#174C4F] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {isAddingSkill ? 'Adding...' : 'Add Skill'}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3">
                    {availableSkills.map(skill => {
                      const selectedSkill = remainingData.skillsToTeach.find(
                        item => item.name === skill.name
                      )

                      const isPending = pendingTeachSkill === skill.name

                      return (
                        <div
                          key={`teach-${skill.id}`}
                          className="flex flex-wrap items-center gap-2"
                        >
                          <button
                            type="button"
                            onClick={() => handleSkillsToTeach(skill)}
                            className={`${skillChipClass} ${selectedSkill ? selectedChipClass : ''}`}
                          >
                            {selectedSkill ? '✓ ' : '+ '}
                            {skill.name}
                          </button>

                          {isPending && !selectedSkill && (
                            <div className="relative">
                              <select
                                autoFocus
                                defaultValue=""
                                onChange={e =>
                                  handleTeachLevelChange(skill.name, e.target.value)
                                }
                                className={levelSelectClass}
                              >
                                <option value="" disabled>
                                  Choose level
                                </option>
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                              </select>

                              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#174C4F]">
                                ▾
                              </span>
                            </div>
                          )}

                          {selectedSkill && (
                            <span className="rounded-full border border-[#DDE8E2] bg-[#F1F6F2] px-3 py-2 text-[11px] font-semibold text-[#174C4F]">
                              {selectedSkill.level}
                            </span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <div className="mb-4">
                    <label className={labelClass}>
                      Skills I want to learn
                    </label>
                    <p className="text-xs text-[#89928D]">
                      Select the skills you are interested in learning.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {availableSkills.map(skill => (
                      <button
                        type="button"
                        key={`learn-${skill.id}`}
                        onClick={() => handleSkillsToLearn(skill)}
                        className={`${skillChipClass} ${remainingData.skillsToLearn.includes(skill.name) ? selectedChipClass : ''}`}
                      >
                        {remainingData.skillsToLearn.includes(skill.name) ? '✓ ' : '+ '}
                        {skill.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {profileStep === 2 && (
              <div className="space-y-6 px-9 py-7 max-[650px]:px-6">
                <div>
                  <label htmlFor="name" className={labelClass}>
                    Full name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={remainingData.name}
                    onChange={e =>
                      setRemainingData(prev => ({
                        ...prev,
                        name: e.target.value
                      }))
                    }
                    placeholder="Enter your full name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="location" className={labelClass}>
                    Location
                  </label>
                  <input
                    id="location"
                    type="text"
                    value={remainingData.location}
                    onChange={e =>
                      setRemainingData(prev => ({
                        ...prev,
                        location: e.target.value
                      }))
                    }
                    placeholder="Eg: Kochi, Kerala"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="bio" className={labelClass}>
                    About you
                    <span className="ml-2 font-normal text-[#9A9A94]">
                      Optional
                    </span>
                  </label>
                  <textarea
                    id="bio"
                    rows="4"
                    value={remainingData.bio}
                    onChange={e =>
                      setRemainingData(prev => ({
                        ...prev,
                        bio: e.target.value
                      }))
                    }
                    placeholder="Tell others a little about yourself..."
                    className={`${inputClass} resize-y`}
                  />
                </div>

                <div>
                  <label htmlFor="availability" className={labelClass}>
                    Availability
                    <span className="ml-2 font-normal text-[#9A9A94]">
                      Optional
                    </span>
                  </label>
                  <input
                    id="availability"
                    type="text"
                    value={remainingData.availability}
                    onChange={e =>
                      setRemainingData(prev => ({
                        ...prev,
                        availability: e.target.value
                      }))
                    }
                    placeholder="Eg: Evenings & weekends"
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-[#EAE5DB] px-9 py-6 max-[650px]:px-6">
              {profileStep === 2 ? (
                <button
                  type="button"
                  onClick={() => setProfileStep(1)}
                  className="text-sm font-semibold text-[#174C4F] transition hover:text-[#E58B73]"
                >
                  ← Back
                </button>
              ) : (
                <span className="text-xs text-[#89928D]">
                  Step 1 of 2
                </span>
              )}

              <button
                type="button"
                onClick={profileStep === 1 ? handleContinue : saveProfile}
                className={modalPrimaryClass}
              >
                {profileStep === 1 ? 'Continue →' : 'Save changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {photoModal && (
        <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-[#102F31]/65 p-4 backdrop-blur-sm">
          <div className="w-full max-w-[410px] overflow-hidden rounded-[24px] bg-[#FAF9F5] shadow-2xl">
            <div className="bg-[#174C4F] px-6 py-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-[2px] text-[#F0A18A]">
                    PERSONALISE YOUR SPACE
                  </p>
                  <h3 className="text-xl font-bold">
                    {photoModal === 'profile' ? 'Profile photo' : 'Cover photo'}
                  </h3>
                </div>

                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => setPhotoModal(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-2xl transition hover:bg-white hover:text-[#174C4F] disabled:opacity-50"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6">
              {photoModal === 'profile' ? (
                user?.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt="Profile"
                    className="mx-auto mb-6 h-[170px] w-[170px] rounded-full border-4 border-white object-cover shadow-lg"
                  />
                ) : (
                  <div className={`mx-auto mb-6 flex h-[170px] w-[170px] items-center justify-center rounded-full text-5xl font-bold shadow-lg ${avatarTheme}`}>
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                )
              ) : (
                <img
                  src={user?.coverImage || '/profile-cover.png'}
                  alt="Cover"
                  className="mb-6 h-[170px] w-full rounded-xl object-cover"
                />
              )}

              <div className="flex flex-col gap-3">
                <label className={`flex w-full items-center justify-center gap-2 rounded-xl bg-[#174C4F] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#E58B73] hover:text-[#174C4F] ${isUploading ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}>
                  <FaCamera />
                  {isUploading ? 'Uploading...' : 'Upload new photo'}
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    disabled={isUploading}
                    onChange={e => handlePhotoChange(e, photoModal)}
                  />
                </label>

                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => handleRemovePhoto(photoModal)}
                  className="w-full rounded-xl border border-[#E6C9C1] bg-[#FCF3EF] px-4 py-3.5 text-sm font-semibold text-[#A75F50] transition hover:bg-[#E58B73] hover:text-[#174C4F] disabled:opacity-50"
                >
                  Remove photo
                </button>

                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => setPhotoModal(null)}
                  className="w-full rounded-xl bg-[#EEECE5] px-4 py-3.5 text-sm font-semibold text-[#5C6666] transition hover:bg-[#E3E0D7] disabled:opacity-50"
                >
                  Cancel
                </button>

                <p className="mt-1 text-center text-[11px] text-[#929B97]">
                  Image files only · Maximum size 5 MB
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Profile
