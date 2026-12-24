
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  FaArrowRight,
  FaArrowLeft,
  FaMapMarkerAlt,
  FaClock,
  FaGraduationCap,
  FaBookOpen,
  FaChalkboardTeacher,
  FaStar,
  FaUsers
} from 'react-icons/fa'
import {
  getRequestsApi,
  getUserByIdApi,
  sendRequestApi
} from '../services/apiServices'

const card = 'rounded-[22px] border border-[#E8E5DA] bg-white shadow-sm'
const button = 'rounded-xl bg-[#174B4D] px-6 py-3.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#0F3638] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60'
const tag = 'rounded-full px-4 py-2 text-sm font-semibold'

const avatarThemes = [
  'bg-[#D5E9E5] text-[#174C4F]',
  'bg-[#E58B73] text-white',
  'bg-[#F1EBDD] text-[#174C4F]'
]

const Modal = ({ children }) => (
  <div className="fixed inset-0 z-[1000] flex items-center justify-center overflow-y-auto bg-[#174B4D]/60 p-4 backdrop-blur-sm">
    <div className="my-auto w-full max-w-[460px] rounded-[22px] border border-[#E8E5DA] bg-white p-7 shadow-2xl max-[480px]:p-5">
      {children}
    </div>
  </div>
)

function UserProfile() {
  const loggedInUserId = localStorage.getItem('userId')
  const navigate = useNavigate()
  const { userId } = useParams()

  const [loggedInUser, setLoggedInUser] = useState(null)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const [showRequestModal, setShowRequestModal] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [showMessageModal, setShowMessageModal] = useState(false)

  const [selectedSkillOffered, setSelectedSkillOffered] = useState('')
  const [selectedSkillWanted, setSelectedSkillWanted] = useState('')
  const [sending, setSending] = useState(false)
  const [message, setMessage] = useState('')

  const getUser = async () => {
    try {
      const response = await getUserByIdApi(userId)
      setUser(response.data)
    } catch (error) {
      console.log('Unable to load user profile', error)
      setUser(null)
    }
  }

  const getLoggedInUser = async () => {
    try {
      const response = await getUserByIdApi(loggedInUserId)
      setLoggedInUser(response.data)
    } catch (error) {
      console.log('Unable to load logged-in user profile', error)
      setLoggedInUser(null)
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setUser(null)
      setLoggedInUser(null)

      const tasks = [getUser()]

      if (loggedInUserId) {
        tasks.push(getLoggedInUser())
      }

      await Promise.all(tasks)
      setLoading(false)
    }

    fetchData()
  }, [userId, loggedInUserId])

  const closeRequestModal = () => {
    setShowRequestModal(false)
    setSelectedSkillOffered('')
    setSelectedSkillWanted('')
  }

  const showMessage = text => {
    setMessage(text)
    setShowMessageModal(true)
  }

  const closeSuccessModal = () => {
    setShowSuccessModal(false)
    setSelectedSkillOffered('')
    setSelectedSkillWanted('')
  }

  const recipientLearningSkills = user?.skillsToLearn || []
  const recipientTeachingSkills = user?.skillsToTeach || []

  const loggedInTeachingSkills = loggedInUser?.skillsToTeach || []
  const loggedInLearningSkills = loggedInUser?.skillsToLearn || []

  const matchingSkillsToTeach = loggedInTeachingSkills.filter(skill =>
    recipientLearningSkills.includes(skill.name)
  )

  const matchingSkillsToLearn = recipientTeachingSkills.filter(skill =>
    loggedInLearningSkills.includes(skill.name)
  )

  const canSwap =
    matchingSkillsToTeach.length > 0 &&
    matchingSkillsToLearn.length > 0

  const handleRequest = async () => {
    if (!loggedInUserId) {
      navigate('/login')
      return
    }

    if (String(userId) === String(loggedInUserId)) {
      showMessage('You cannot send a request to yourself.')
      return
    }

    if (!selectedSkillOffered || !selectedSkillWanted) {
      showMessage('Please select both skills before sending your request.')
      return
    }

    const validOffer = matchingSkillsToTeach.some(
      skill => skill.name === selectedSkillOffered
    )

    const validWanted = matchingSkillsToLearn.some(
      skill => skill.name === selectedSkillWanted
    )

    if (!validOffer || !validWanted) {
      showMessage('Please select a valid mutual skill combination.')
      return
    }

    const requestData = {
      fromUserId: loggedInUserId,
      toUserId: userId,
      skillOffered: selectedSkillOffered,
      skillWanted: selectedSkillWanted,
      status: 'pending',
      createdAt: new Date().toISOString()
    }

    try {
      setSending(true)

      const response = await getRequestsApi()
      const requests = response.data || []

      const alreadyExists = requests.some(request =>
        String(request.fromUserId) === String(loggedInUserId) &&
        String(request.toUserId) === String(userId) &&
        request.skillOffered === selectedSkillOffered &&
        request.skillWanted === selectedSkillWanted &&
        ['pending', 'accepted'].includes(request.status)
      )

      if (alreadyExists) {
        showMessage('You have already sent this skill swap request.')
        return
      }

      await sendRequestApi(requestData)

      setShowRequestModal(false)
      setShowSuccessModal(true)
    } catch (error) {
      console.log('Request error:', error)
      showMessage('Your request could not be sent. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const skillSelect = (label, value, setValue, options) => (
    <label className="mb-4 block text-sm font-semibold text-[#174B4D]">
      {label}
      <select
        value={value}
        onChange={e => setValue(e.target.value)}
        className="mt-2 w-full rounded-xl border border-[#C9C6BA] bg-white p-3.5 text-sm font-normal text-[#5C6666] outline-none transition focus:border-[#174B4D] focus:ring-2 focus:ring-[#174B4D]/10"
      >
        <option value="">Select a skill</option>
        {options.map(skill => (
          <option key={skill.name} value={skill.name}>
            {skill.name}
          </option>
        ))}
      </select>
      {options.length === 0 && (
        <span className="mt-2 block text-xs font-normal text-[#B45B4B]">
          No matching skills available.
        </span>
      )}
    </label>
  )

  const skillBox = (title, subtitle, items, colour, icon, accent) => (
    <section className={`${card} group overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lg`}>
      <div className={`h-1.5 ${accent}`} />

      <div className="p-7 max-[480px]:p-5">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F8F7F2] text-xl text-[#174B4D] transition group-hover:bg-[#FBE3DC]">
            {icon}
          </div>

          <div>
            <h2 className="text-sm font-bold tracking-wide text-[#174B4D]">
              {title}
            </h2>
            <p className="mt-1 text-xs text-[#87908A]">
              {subtitle}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {items.length > 0 ? (
            items.map((text, index) => (
              <span
                key={`${text}-${index}`}
                className={`${tag} ${colour} transition duration-200 hover:scale-[1.03]`}
              >
                {text}
              </span>
            ))
          ) : (
            <p className="text-sm text-[#87908A]">
              No skills added yet.
            </p>
          )}
        </div>

        <div className="mt-6 border-t border-[#F0EEE7] pt-4">
          <span className="text-xs font-medium text-[#87908A]">
            {items.length} {items.length === 1 ? 'skill' : 'skills'} listed
          </span>
        </div>
      </div>
    </section>
  )

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8F7F2] text-[#174B4D]">
        Loading profile...
      </main>
    )
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-[#F8F7F2] px-5 py-16 text-center">
        <button
          type="button"
          onClick={() => navigate('/explore')}
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#174B4D] transition hover:text-[#E58B73]"
        >
          <FaArrowLeft />
          Back to Explore
        </button>

        <h2 className="text-2xl font-bold text-[#174B4D]">
          User not found
        </h2>
        <p className="mt-2 text-sm text-[#5C6666]">
          This profile may no longer be available.
        </p>
      </main>
    )
  }

  const isOwnProfile = loggedInUserId &&
    String(userId) === String(loggedInUserId)

  const avatarTheme = avatarThemes[
    Math.abs(Number(user.id) || 0) % avatarThemes.length
  ]

  const teachingSkills = (user.skillsToTeach || []).map(skill =>
    skill.level ? `${skill.name} · ${skill.level}` : skill.name
  )

  const learningSkills = user.skillsToLearn || []

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F7F2] pb-20 text-[#174B4D]">
      <div className="mx-auto max-w-[1080px] px-5 pt-7">
        <button
          type="button"
          onClick={() => navigate('/explore')}
          className="group inline-flex items-center gap-2 text-sm font-semibold text-[#174B4D] transition hover:text-[#E58B73]"
        >
          <FaArrowLeft className="transition group-hover:-translate-x-1" />
          Back to Explore
        </button>
      </div>

      <section className="relative mt-6 h-[300px] overflow-hidden bg-[#174B4D] max-[767px]:h-[220px]">
        <img
          src={user.coverImage || '/profile-cover.png'}
          alt="Profile cover"
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#123B3D]/80 via-[#123B3D]/30 to-transparent" />

      </section>

      <div className="relative mx-auto max-w-[1040px] space-y-8 px-5">
        <section className={`${card} relative -mt-[75px] overflow-hidden`}>
          <div className="absolute right-0 top-0 h-40 w-40 translate-x-16 -translate-y-16 rounded-full bg-[#F1EBDD]/70" />

          <div className="relative flex flex-wrap items-center gap-7 p-7 max-[480px]:gap-5 max-[480px]:p-5">
            {user.profileImage ? (
              <img
                src={user.profileImage}
                alt={user.name}
                className="h-32 w-32 shrink-0 rounded-[28px] border-4 border-white object-cover shadow-lg max-[480px]:h-24 max-[480px]:w-24"
              />
            ) : (
              <div className={`${avatarTheme} flex h-32 w-32 shrink-0 items-center justify-center rounded-[28px] border-4 border-white text-5xl font-bold shadow-lg max-[480px]:h-24 max-[480px]:w-24 max-[480px]:text-3xl`}>
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#EAF3ED] px-3 py-1.5 text-[10px] font-bold tracking-wider text-[#397452]">
                  SKILLSWAP MEMBER
                </span>

                {isOwnProfile && (
                  <span className="rounded-full bg-[#FBE3DC] px-3 py-1.5 text-[10px] font-bold tracking-wider text-[#A85D49]">
                    YOUR PROFILE
                  </span>
                )}
              </div>

              <h1 className="break-words text-3xl font-bold tracking-tight text-[#174B4D] max-[480px]:text-2xl">
                {user.name}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#75817D]">
                <span className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-[#E58B73]" />
                  {user.location || 'Location not added'}
                </span>

                {user.availability && (
                  <span className="flex items-center gap-2">
                    <FaClock className="text-[#E58B73]" />
                    {user.availability}
                  </span>
                )}
              </div>

              {user.bio && (
                <p className="mt-4 max-w-[650px] whitespace-pre-wrap text-sm leading-7 text-[#66736E]">
                  {user.bio}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 border-t border-[#F0EEE7] bg-[#FCFBF8] px-7 py-4 max-[480px]:gap-4 max-[480px]:px-5">
            <div className="flex items-center gap-2 text-sm text-[#5C6666]">
              <FaChalkboardTeacher className="text-[#E58B73]" />
              <strong className="text-[#174B4D]">{teachingSkills.length}</strong>
              Skills offered
            </div>

            <div className="flex items-center gap-2 text-sm text-[#5C6666]">
              <FaBookOpen className="text-[#E58B73]" />
              <strong className="text-[#174B4D]">{learningSkills.length}</strong>
              Skills interested in
            </div>
          </div>
        </section>

        {!isOwnProfile && (
          <section className="relative overflow-hidden rounded-[22px] border border-[#F1D4C9] bg-[#FBE3DC] p-7 max-[480px]:p-5">
            <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border-[25px] border-white/20" />

            <div className="relative flex flex-wrap items-center justify-between gap-6">
              {!loggedInUserId ? (
                <>
                  <div className="min-w-0 flex-1">
                    <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold tracking-[1.5px] text-[#A85D49]">
                      <FaStar />
                      YOUR NEXT SKILL CONNECTION
                    </span>

                    <h2 className="text-2xl font-bold text-[#174B4D] max-[480px]:text-xl">
                      Something worth learning starts here.
                    </h2>

                    <p className="mt-2 max-w-[500px] text-sm leading-6 text-[#78645D]">
                      Join SkillSwap to connect with {user.name}, share your
                      knowledge and discover new skills.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 max-[480px]:w-full">
                    <button
                      type="button"
                      onClick={() => navigate('/login')}
                      className={`${button} max-[480px]:flex-1`}
                    >
                      Login
                    </button>

                    <button
                      type="button"
                      onClick={() => navigate('/register')}
                      className="rounded-xl border border-[#174B4D] bg-white/60 px-6 py-3.5 text-sm font-bold text-[#174B4D] transition hover:bg-[#174B4D] hover:text-white max-[480px]:flex-1"
                    >
                      Join Now
                      <FaArrowRight className="ml-2 inline" />
                    </button>
                  </div>
                </>
              ) : canSwap ? (
                <>
                  <div className="min-w-0 flex-1">
                    <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold tracking-[1.5px] text-[#A85D49]">
                      <FaStar />
                      MUTUAL SKILL MATCH
                    </span>

                    <h2 className="text-2xl font-bold text-[#174B4D]">
                      You two can swap!
                    </h2>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#174B4D]">
                        You teach: {matchingSkillsToTeach.map(skill => skill.name).join(', ')}
                      </span>

                      <span className="text-xl font-bold text-[#174B4D]">
                        ⇄
                      </span>

                      <span className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#174B4D]">
                        You learn: {matchingSkillsToLearn.map(skill => skill.name).join(', ')}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className={`${button} max-[480px]:w-full`}
                    onClick={() => setShowRequestModal(true)}
                  >
                    Send swap request
                    <FaArrowRight className="ml-2 inline" />
                  </button>
                </>
              ) : (
                <div className="relative">
                  <h2 className="text-xl font-bold text-[#174B4D]">
                    Keep exploring!
                  </h2>
                  <p className="mt-2 text-sm text-[#78645D]">
                    You don't have a mutual skill match with this member yet.
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        <section>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="mb-2 text-[10px] font-bold tracking-[2px] text-[#E58B73]">
                SKILL EXCHANGE
              </p>
              <h2 className="text-2xl font-bold text-[#174B4D]">
                Skills & interests
              </h2>
              <p className="mt-1 text-sm text-[#87908A]">
                Explore what this member offers and hopes to learn.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {skillBox(
              'OFFERING TO TEACH',
              'Skills this member can share with others',
              teachingSkills,
              'bg-[#D9EBE4] text-[#174B4D]',
              <FaGraduationCap />,
              'bg-[#4C9480]'
            )}

            {skillBox(
              'LOOKING TO LEARN',
              'Skills this member wants to explore',
              learningSkills,
              'bg-[#F1EBDD] text-[#8B604B]',
              <FaBookOpen />,
              'bg-[#E58B73]'
            )}
          </div>
        </section>

        {user.availability && (
          <section className={`${card} flex flex-wrap items-center gap-5 p-6`}>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FBE3DC] text-xl text-[#B66B54]">
              <FaClock />
            </div>

            <div className="flex-1">
              <h2 className="text-sm font-bold tracking-wide text-[#174B4D]">
                AVAILABILITY
              </h2>
              <p className="mt-1 text-sm leading-6 text-[#66736E]">
                {user.availability}
              </p>
            </div>
          </section>
        )}

        <section className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-[#174B4D] px-7 py-6 text-white max-[480px]:p-5">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-xl text-[#E58B73]">
              <FaUsers />
            </div>
            <div>
              <h3 className="font-bold">
                Skills grow when shared.
              </h3>
              <p className="mt-1 text-xs text-white/65">
                Discover more people in the SkillSwap community.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/explore')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#F5B29D] transition hover:gap-4"
          >
            Explore people
            <FaArrowRight />
          </button>
        </section>
      </div>

      {showRequestModal && (
        <Modal>
          <button
            type="button"
            onClick={closeRequestModal}
            disabled={sending}
            className="float-right flex h-8 w-8 items-center justify-center rounded-full bg-[#F1EBDD] text-xl text-[#5C6666] hover:bg-[#E8DED0]"
          >
            ×
          </button>

          <h2 className="mb-2 pr-8 text-2xl font-bold text-[#174B4D]">
            Send Skill Swap Request
          </h2>

          <p className="mb-6 text-sm leading-6 text-[#5C6666]">
            Choose a skill you can teach and a skill you want to learn.
          </p>

          {skillSelect(
            'You Can Teach',
            selectedSkillOffered,
            setSelectedSkillOffered,
            matchingSkillsToTeach
          )}

          <div className="my-3 text-center text-2xl font-bold text-[#E58B73]">
            ↕
          </div>

          {skillSelect(
            'You Want To Learn',
            selectedSkillWanted,
            setSelectedSkillWanted,
            matchingSkillsToLearn
          )}

          <div className="mt-5 rounded-xl bg-[#F8F7F2] p-4">
            <p className="my-2 flex justify-between gap-3 text-sm text-[#5C6666]">
              You teach:
              <strong className="text-right text-[#174B4D]">
                {selectedSkillOffered || 'Not selected'}
              </strong>
            </p>

            <p className="my-2 flex justify-between gap-3 text-sm text-[#5C6666]">
              You learn:
              <strong className="text-right text-[#174B4D]">
                {selectedSkillWanted || 'Not selected'}
              </strong>
            </p>
          </div>

          <div className="mt-6 flex justify-end gap-3 max-[400px]:flex-col-reverse">
            <button
              type="button"
              disabled={sending}
              onClick={closeRequestModal}
              className="rounded-xl border border-[#C9C6BA] px-5 py-3 text-sm font-semibold text-[#5C6666] hover:bg-[#F8F7F2] max-[400px]:w-full"
            >
              Cancel
            </button>

            <button
              type="button"
              className={button}
              onClick={handleRequest}
              disabled={
                sending ||
                !selectedSkillOffered ||
                !selectedSkillWanted ||
                matchingSkillsToTeach.length === 0 ||
                matchingSkillsToLearn.length === 0
              }
            >
              {sending ? 'Sending...' : 'Send Request'}
            </button>
          </div>
        </Modal>
      )}

      {showSuccessModal && (
        <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-[#174B4D]/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-[420px] rounded-[22px] border border-[#E8E5DA] bg-white px-8 py-9 text-center shadow-2xl max-[400px]:px-5">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#E5F3ED] text-3xl font-bold text-[#27845B]">
              ✓
            </div>

            <h2 className="mb-3 text-2xl font-bold text-[#174B4D]">
              Request Sent!
            </h2>

            <p className="mb-6 text-sm leading-7 text-[#5C6666]">
              Your skill swap request has been sent to {user.name}.
              You can check its status in your requests.
            </p>

            <div className="mb-6 rounded-xl bg-[#F8F7F2] p-4 text-left">
              <p className="mb-3 flex justify-between gap-3 text-sm text-[#5C6666]">
                You teach:
                <strong className="text-right text-[#174B4D]">
                  {selectedSkillOffered}
                </strong>
              </p>

              <p className="flex justify-between gap-3 text-sm text-[#5C6666]">
                You learn:
                <strong className="text-right text-[#174B4D]">
                  {selectedSkillWanted}
                </strong>
              </p>
            </div>

            <button
              type="button"
              onClick={closeSuccessModal}
              className={`${button} w-full`}
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {showMessageModal && (
        <div className="fixed inset-0 z-[1200] flex items-center justify-center bg-[#174B4D]/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-[400px] rounded-[22px] border border-[#E8E5DA] bg-white px-8 py-9 text-center shadow-2xl max-[400px]:px-5">
            <div className="mx-auto mb-5 flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#FBE3DC] text-[28px] font-bold text-[#B4443A]">
              !
            </div>

            <h2 className="mb-3 text-xl font-bold text-[#174B4D]">
              Unable to Send Request
            </h2>

            <p className="mb-7 text-sm leading-7 text-[#5C6666]">
              {message}
            </p>

            <button
              type="button"
              onClick={() => setShowMessageModal(false)}
              className={`${button} w-full`}
            >
              Okay
            </button>
          </div>
        </div>
      )}
    </main>
  )
}

export default UserProfile
