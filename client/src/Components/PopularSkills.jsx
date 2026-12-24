
import { NavLink } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'

function PopularSkills() {
  const [visibleCards, setVisibleCards] = useState([])
  const skillRefs = useRef([])

  const skills = [
    {
      number: '01',
      symbol: '</>',
      title: 'Programming',
      description: 'Web development, JavaScript, Python and more.',
      tags: ['JavaScript', 'Python', 'Web'],
      theme: 'teal',
    },
    {
      number: '02',
      symbol: '✦',
      title: 'UI / UX Design',
      description: 'Turn ideas into interfaces people enjoy using.',
      tags: ['Figma', 'Design', 'UX'],
      theme: 'coral',
    },
    {
      number: '03',
      symbol: '◉',
      title: 'Photography',
      description: 'Learn composition, editing and how to capture better moments.',
      tags: ['Camera', 'Editing', 'Portraits'],
      theme: 'sand',
    },
    {
      number: '04',
      symbol: 'あ',
      title: 'Languages',
      description: 'Practice a new language with someone who speaks it.',
      tags: ['English', 'Spanish', 'Japanese'],
      theme: 'light',
    },
    {
      number: '05',
      symbol: '♪',
      title: 'Music',
      description: 'Exchange what you know about instruments, rhythm and sound.',
      tags: ['Guitar', 'Piano', 'Vocals'],
      theme: 'dark-teal',
    },
    {
      number: '06',
      symbol: '+',
      title: 'Business & Excel',
      description: 'Learn practical tools for work, productivity and business.',
      tags: ['Excel', 'Finance', 'Business'],
      theme: 'outline',
    },
  ]

  const cardThemes = {
    teal: {
      card: 'bg-[#174C4F] text-[#F9F7F2]',
      number: 'text-[#E58B73]',
      arrow: 'bg-[#E58B73] text-[#174C4F]',
      symbol: 'bg-[#F3E7D3] text-[#174C4F]',
      description: 'text-[#CFE0DD]',
      tags: 'bg-[rgba(249,247,242,0.12)] text-[#F9F7F2]',
    },

    coral: {
      card: 'bg-[#E58B73] text-[#174C4F]',
      number: 'text-[#174C4F]',
      arrow: 'bg-[#174C4F] text-[#F9F7F2]',
      symbol: 'bg-[#F9F7F2] text-[#174C4F]',
      description: 'text-[#174C4F]',
      tags: 'bg-[rgba(23,76,79,0.12)] text-[#174C4F]',
    },

    sand: {
      card: 'bg-[#F3E7D3] text-[#174C4F]',
      number: 'text-[#E58B73]',
      arrow: 'bg-[#174C4F] text-[#F9F7F2]',
      symbol: 'bg-[#E58B73] text-[#174C4F]',
      description: 'text-[#5C6666]',
      tags: 'bg-[rgba(23,76,79,0.08)] text-[#174C4F]',
    },

    light: {
      card: 'border border-[#F3E7D3] bg-white text-[#174C4F]',
      number: 'text-[#E58B73]',
      arrow: 'bg-[#F3E7D3] text-[#174C4F]',
      symbol: 'bg-[#F3E7D3] text-[#174C4F]',
      description: 'text-[#5C6666]',
      tags: 'bg-[#F3E7D3] text-[#174C4F]',
    },

    'dark-teal': {
      card: 'bg-[#174C4F] text-[#F9F7F2]',
      number: 'text-[#E58B73]',
      arrow: 'bg-[#F9F7F2] text-[#174C4F]',
      symbol: 'bg-[#E58B73] text-[#174C4F]',
      description: 'text-[#CFE0DD]',
      tags: 'bg-[rgba(249,247,242,0.12)] text-[#F9F7F2]',
    },

    outline: {
      card: 'border-2 border-[#174C4F] bg-transparent text-[#174C4F]',
      number: 'text-[#E58B73]',
      arrow: 'bg-[#174C4F] text-[#F9F7F2]',
      symbol: 'bg-[#E58B73] text-[#174C4F]',
      description: 'text-[#5C6666]',
      tags: 'bg-[#F3E7D3] text-[#174C4F]',
    },
  }

  const entryClasses = [
    'skill-from-left',
    'skill-from-top',
    'skill-from-right',
    'skill-from-left',
    'skill-from-bottom',
    'skill-from-right',
  ]

  const delays = [100, 250, 400, 550, 700, 850]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index)

            setVisibleCards((prev) =>
              prev.includes(index) ? prev : [...prev, index]
            )

            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.2,
      }
    )

    skillRefs.current.forEach((element) => {
      if (element) {
        observer.observe(element)
      }
    })

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <section className="overflow-hidden bg-[#F9F7F2] py-24 max-[991px]:py-20 max-[576px]:py-16">

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">

        <div className="mb-14 grid grid-cols-1 items-end gap-6 lg:grid-cols-12 max-[991px]:mb-12">

          <div className="lg:col-span-7">

            <p className="mb-4 text-[0.8rem] font-bold tracking-[2.5px] text-[#E58B73]">
              EXPLORE SKILLS
            </p>

            <h2 className="m-0 text-[clamp(2.5rem,5vw,4rem)] font-bold leading-none tracking-[-2px] text-[#174C4F] max-[576px]:text-[2.7rem]">
              Something worth
              <span className="text-[#E58B73]"> learning.</span>
            </h2>

          </div>

          <div className="lg:col-span-5">

            <p className="mb-0 ml-auto max-w-[430px] text-base leading-[1.7] text-[#5C6666] max-[991px]:ml-0 max-[991px]:mt-6">
              From creative skills to practical knowledge, find
              something you can learn — or something you can teach.
            </p>

          </div>

        </div>

        <div className="grid grid-cols-3 gap-6 max-[991px]:grid-cols-2 max-[576px]:grid-cols-1">

          {skills.map((skill, index) => {
            const theme = cardThemes[skill.theme]

            return (
              <div
                key={skill.number}
                ref={(element) => (skillRefs.current[index] = element)}
                data-index={index}
                style={{
                  animationDelay: visibleCards.includes(index)
                    ? `${delays[index]}ms`
                    : '0ms',
                }}
                className={`group relative flex min-h-[310px] flex-col overflow-hidden rounded-[22px] p-7 hover:shadow-[0_18px_35px_rgba(23,76,79,0.12)] ${
                  theme.card
                } ${
                  visibleCards.includes(index)
                    ? `skill-card-enter ${entryClasses[index]}`
                    : 'opacity-0'
                }`}
              >

                <div className="mb-8 flex items-center justify-between">

                  <span className={`text-xs font-bold tracking-[1.5px] ${theme.number}`}>
                    {skill.number}
                  </span>

                  <span className={`flex h-[38px] w-[38px] items-center justify-center rounded-full text-[1.1rem] transition-transform duration-300 group-hover:rotate-45 ${theme.arrow}`}>
                    ↗
                  </span>

                </div>

                <div className={`mb-6 flex h-[62px] w-[62px] items-center justify-center rounded-2xl text-[1.7rem] font-bold transition-transform duration-300 group-hover:scale-110 ${theme.symbol}`}>
                  {skill.symbol}
                </div>

                <h3 className="mb-[0.65rem] text-[1.35rem] font-bold">
                  {skill.title}
                </h3>

                <p className={`m-0 max-w-[310px] text-[0.92rem] leading-[1.6] ${theme.description}`}>
                  {skill.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-[0.45rem]">

                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-full px-[0.7rem] py-[0.35rem] text-[0.7rem] font-semibold ${theme.tags}`}
                    >
                      {tag}
                    </span>
                  ))}

                </div>

              </div>
            )
          })}

        </div>

        <div className="mt-14 flex items-center justify-center gap-3 max-[576px]:flex-col max-[576px]:gap-2">

          <p className="m-0 text-[0.9rem] text-[#5C6666]">
            Don't see your skill?
          </p>

          <NavLink
            to="/explore"
            className="border-b-2 border-[#E58B73] pb-[2px] text-[0.9rem] font-bold text-[#174C4F] no-underline transition-all duration-300 hover:text-[#E58B73]"
          >
            Explore all skills
            <span className="ml-1 text-[#E58B73] transition-all duration-200">
              →
            </span>
          </NavLink>

        </div>

      </div>

    </section>
  )
}

export default PopularSkills
