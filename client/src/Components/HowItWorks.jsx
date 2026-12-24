
import { NavLink } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'

function HowItWorks() {

  const [visibleCards, setVisibleCards] = useState([])

  const cardRefs = useRef([])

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

    cardRefs.current.forEach((card) => {
      if (card) {
        observer.observe(card)
      }
    })

    return () => {
      observer.disconnect()
    }

  }, [])

  const steps = [
    {
      number: '01',
      title: 'Create your profile',
      description: 'Sign up and tell people a little about yourself.',
      label: 'PROFILE',
      symbol: '→',
    },
    {
      number: '02',
      title: 'Add your skills',
      description: 'List what you can teach and what you want to learn.',
      label: 'SKILLS',
      symbol: '→',
    },
    {
      number: '03',
      title: 'Send a swap request',
      description: 'Find someone on Explore and propose a skill swap.',
      label: 'REQUEST',
      symbol: '→',
    },
    {
      number: '04',
      title: 'Start swapping',
      description: 'Once they accept, you teach each other and both grow.',
      label: 'SWAP',
      symbol: '✓',
    },
  ]

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#E58B73] py-20 text-[#174C4F] max-[991px]:py-[4.5rem] max-[576px]:py-16"
    >

      {/* Decorative Ring */}
      <div className="pointer-events-none absolute -right-[70px] -top-[70px] h-[260px] w-[260px] rounded-full border-2 border-dashed border-[#174C4F] opacity-35"></div>

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-4">

          <div className="lg:col-span-7">

            <p className="mb-4 text-[0.85rem] font-bold tracking-[2.5px] text-[#174C4F]">
              HOW IT WORKS
            </p>

            <h2 className="m-0 text-[clamp(2.2rem,4vw,3.4rem)] font-bold leading-[1.08] tracking-[-1.5px] text-[#174C4F] max-[576px]:text-[2.2rem]">
              Four steps to <span className="text-[#F9F7F2]">your first swap.</span>
            </h2>

          </div>

          <div className="lg:col-span-5">

            <p className="m-0 max-w-[420px] text-[1.05rem] leading-[1.7] text-[#174C4F] max-[576px]:text-[0.95rem]">
              No money, no complicated setup. Just people trading
              what they know.
            </p>

          </div>

        </div>


        {/* Steps */}
        <div className="mt-14 grid grid-cols-4 items-start gap-6 max-[991px]:grid-cols-2 max-[991px]:gap-6 max-[576px]:mt-10 max-[576px]:grid-cols-1">

          {steps.map((step, index) => (

            <div
              key={step.number}
              ref={(element) => (cardRefs.current[index] = element)}
              data-index={index}
              className={`
                relative rounded-[20px] bg-[#174C4F]
                px-6 pb-5 pt-7 text-[#F9F7F2]
                transition-all duration-200
                hover:-translate-y-1.5
                hover:shadow-[0_14px_30px_rgba(23,76,79,0.22)]
                ${index === 0 ? 'mt-24' : ''}
                ${index === 1 ? 'mt-16' : ''}
                ${index === 2 ? 'mt-8' : ''}
                ${index === 3 ? 'mt-0' : ''}
                ${index === 0 ? 'max-[991px]:mt-0' : ''}
                ${index === 1 ? 'max-[991px]:mt-0' : ''}
                ${index === 2 ? 'max-[991px]:mt-0' : ''}
                max-[576px]:mt-0
                ${visibleCards.includes(index)
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-[35px] opacity-0'}
                ${index === 0 ? 'delay-100' : ''}
                ${index === 1 ? 'delay-[350ms]' : ''}
                ${index === 2 ? 'delay-[600ms]' : ''}
                ${index === 3 ? 'delay-[850ms]' : ''}
                transition-[opacity,transform,box-shadow]
                duration-[600ms]
              `}
            >

              {/* Number */}
              <div className="mb-3 text-[3.6rem] font-bold leading-none text-transparent [-webkit-text-stroke:2px_#E58B73] max-[576px]:text-5xl">
                {step.number}
              </div>

              {/* Card Content */}
              <h3 className="mb-2 text-xl font-bold text-[#F9F7F2]">
                {step.title}
              </h3>

              <p className="m-0 text-[0.95rem] leading-[1.6] text-[#CFE0DD]">
                {step.description}
              </p>

              {/* Perforated Line */}
              <div className="relative mx-[-1.5rem] mb-4 mt-6 border-t-2 border-dashed border-[rgba(249,247,242,0.35)] before:absolute before:-left-3 before:-top-[13px] before:h-6 before:w-6 before:rounded-full before:bg-[#E58B73] after:absolute after:-right-3 after:-top-[13px] after:h-6 after:w-6 after:rounded-full after:bg-[#E58B73]"></div>

              {/* Ticket Stub */}
              <div className="flex items-center justify-between text-xs font-bold tracking-[1.5px] text-[#F9F7F2]">

                <span>{step.label}</span>

                <span className="text-base tracking-normal text-[#E58B73]">
                  {step.symbol}
                </span>

              </div>

            </div>

          ))}

        </div>


        {/* CTA */}
        <div className="mt-14 text-center">

          <NavLink
            to="/register"
            className="inline-block rounded-lg border-2 border-[#174C4F] bg-[#174C4F] px-7 py-3.5 font-bold text-[#F9F7F2] no-underline transition-all duration-200 hover:border-[#F9F7F2] hover:bg-[#F9F7F2] hover:text-[#174C4F]"
          >
            Create your profile
          </NavLink>

        </div>

      </div>
    </section>
  )
}

export default HowItWorks
