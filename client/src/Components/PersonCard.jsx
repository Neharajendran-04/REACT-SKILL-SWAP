
import { useNavigate } from 'react-router-dom'
import { FaArrowRight, FaMapMarkerAlt } from 'react-icons/fa'

function PersonCard({ person }) {
  const navigate = useNavigate()

  const avatarThemes = [
    'bg-[#D5E9E5] text-[#174C4F]',
    'bg-[#E58B73] text-white',
    'bg-[#F1EBDD] text-[#174C4F]'
  ]

  const avatarTheme = avatarThemes[
    Math.abs(Number(person.id) || 0) % avatarThemes.length
  ]

  const handleViewProfile = () => {
    navigate(`/user/${person.id}`)
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8E5DA] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C7DCD5] hover:shadow-xl">

      <div className="h-2 bg-gradient-to-r from-[#174C4F] via-[#4E8580] to-[#E58B73]" />

      <div className="flex flex-1 flex-col p-6">

        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {person.profileImage ? (
              <img
                src={person.profileImage}
                alt={person.name}
                className="h-16 w-16 rounded-full border-2 border-[#F1EBDD] object-cover"
              />
            ) : (
              <div className={`${avatarTheme} flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold`}>
                {person.name?.[0]?.toUpperCase() || 'U'}
              </div>
            )}

            <div>
              <span className="mb-1 block text-[10px] font-bold tracking-[0.15em] text-[#A8462F]">
                SKILLSWAP MEMBER
              </span>
              <span className="text-xs font-medium text-[#718080]">
                Potential match
              </span>
            </div>
          </div>

          <span className="rounded-full bg-[#EAF3ED] px-3 py-1.5 text-xs font-semibold text-[#397452]">
            <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#79B99B]" />
            Match
          </span>
        </div>

        <div className="mb-5">
          <h3 className="mb-2 break-words text-xl font-bold text-[#174C4F]">
            {person.name}
          </h3>

          <p className="flex items-center gap-2 text-sm text-[#718080]">
            <FaMapMarkerAlt className="shrink-0 text-[#E58B73]" />
            {person.location || 'SkillSwap member'}
          </p>
        </div>

        <div className="mb-6 flex-1 space-y-4 rounded-xl bg-[#F9F7F2] p-4">

          <div>
            <span className="mb-2 block text-[10px] font-bold tracking-[0.15em] text-[#A8462F]">
              CAN TEACH
            </span>

            <p className="break-words text-sm font-semibold leading-relaxed text-[#174C4F]">
              {person.skillsToTeach?.map(skill => skill.name).join(', ') || 'Not specified'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-[#E5DED0]" />
            <span className="text-lg text-[#E58B73]">↔</span>
            <div className="h-px flex-1 bg-[#E5DED0]" />
          </div>

          <div>
            <span className="mb-2 block text-[10px] font-bold tracking-[0.15em] text-[#A8462F]">
              WANTS TO LEARN
            </span>

            <p className="break-words text-sm font-semibold leading-relaxed text-[#174C4F]">
              {person.skillsToLearn?.join(', ') || 'Not specified'}
            </p>
          </div>

        </div>

        <button
          type="button"
          onClick={handleViewProfile}
          className="group/btn flex w-full items-center justify-between rounded-xl bg-[#174C4F] px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#103B3E]"
        >
          View profile

          <FaArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-1.5" />
        </button>

      </div>
    </article>
  )
}

export default PersonCard
