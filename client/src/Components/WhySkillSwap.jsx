
import { NavLink } from 'react-router-dom'
import { useEffect, useRef } from 'react'

function WhySkillSwap() {
  const contentRef = useRef(null)
  const benefit1Ref = useRef(null)
  const benefit2Ref = useRef(null)
  const benefit3Ref = useRef(null)

  useEffect(() => {
    const elements = [
      contentRef.current,
      benefit1Ref.current,
      benefit2Ref.current,
      benefit3Ref.current,
    ]

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2 }
    )

    elements.forEach((element) => {
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const revealClass =
    'opacity-0 translate-y-[35px] transition-all duration-700 ease-out'

  return (
    <section
      className="relative overflow-hidden bg-cover bg-center bg-fixed px-0 py-24 text-[#F9F7F2] max-[991px]:py-20 max-[576px]:py-16"
      style={{ backgroundImage: "url('/image.png')" }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[#174C4F]/[0.88]" />

      <div className="pointer-events-none absolute -right-[100px] -top-[160px] h-[320px] w-[320px] rounded-full border-2 border-dashed border-[#E58B73]/50" />

      <div className="pointer-events-none absolute -bottom-[100px] -left-[60px] h-[180px] w-[180px] rounded-full border border-[#F3E7D3]/25" />

      <div className="relative z-10 mx-auto w-full max-w-[1140px] px-3">

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[7fr_5fr] lg:gap-12">

          <div ref={contentRef} className={revealClass}>

            <p className="mb-4 text-[0.8rem] font-bold tracking-[2.5px] text-[#E58B73]">
              WHY SKILLSWAP
            </p>

            <h2 className="m-0 max-w-[760px] text-[clamp(2.5rem,5vw,4.2rem)] font-bold leading-[1.05] tracking-[-2px] text-[#F9F7F2] max-[576px]:text-[2.6rem] max-[576px]:tracking-[-1.5px]">
              Your next skill could come from
              <span className="text-[#E58B73]">
                {' '}someone just like you.
              </span>
            </h2>

            <p className="mt-6 max-w-[600px] text-base leading-[1.75] text-[#CFE0DD] max-[576px]:text-[0.95rem]">
              SkillSwap makes learning more personal. Instead of paying
              for lessons or scrolling through endless tutorials, exchange
              what you know with someone who wants to learn it.
            </p>

           
          </div>

          <div className="w-full">

            <div className="ml-auto max-w-[430px] max-[991px]:ml-0 max-[991px]:max-w-[600px]">

              <div
                ref={benefit1Ref}
                style={{ transitionDelay: '0.15s' }}
                className={`flex gap-5 border-b border-[#F9F7F2]/[0.18] py-[1.4rem] first:pt-0 ${revealClass}`}
              >
                <div className="shrink-0 pt-[0.2rem] text-[0.8rem] font-bold tracking-[1px] text-[#E58B73]">
                  01
                </div>

                <div>
                  <h3 className="mb-[0.4rem] text-[1.1rem] font-bold text-[#F9F7F2]">
                    Learn for free
                  </h3>
                  <p className="m-0 text-[0.9rem] leading-[1.6] text-[#CFE0DD]">
                    Exchange knowledge instead of paying for lessons.
                  </p>
                </div>
              </div>

              <div
                ref={benefit2Ref}
                style={{ transitionDelay: '0.4s' }}
                className={`flex gap-5 border-b border-[#F9F7F2]/[0.18] py-[1.4rem] ${revealClass}`}
              >
                <div className="shrink-0 pt-[0.2rem] text-[0.8rem] font-bold tracking-[1px] text-[#E58B73]">
                  02
                </div>

                <div>
                  <h3 className="mb-[0.4rem] text-[1.1rem] font-bold text-[#F9F7F2]">
                    Teach what you know
                  </h3>
                  <p className="m-0 text-[0.9rem] leading-[1.6] text-[#CFE0DD]">
                    Turn your existing skills into something valuable.
                  </p>
                </div>
              </div>

              <div
                ref={benefit3Ref}
                style={{ transitionDelay: '0.65s' }}
                className={`flex gap-5 py-[1.4rem] ${revealClass}`}
              >
                <div className="shrink-0 pt-[0.2rem] text-[0.8rem] font-bold tracking-[1px] text-[#E58B73]">
                  03
                </div>

                <div>
                  <h3 className="mb-[0.4rem] text-[1.1rem] font-bold text-[#F9F7F2]">
                    Meet curious people
                  </h3>
                  <p className="m-0 text-[0.9rem] leading-[1.6] text-[#CFE0DD]">
                    Connect with people who are ready to learn and share.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

        <div className="mt-20 flex items-center justify-between gap-8 rounded-2xl border border-[#F9F7F2]/[0.15] bg-[#F9F7F2]/[0.08] p-7 backdrop-blur-[4px] max-[991px]:mt-16 max-[576px]:flex-col max-[576px]:items-start max-[576px]:p-6">

          <div>
            <p className="mb-[0.4rem] text-[0.7rem] font-bold tracking-[2px] text-[#E58B73]">
              READY TO SWAP?
            </p>

            <h3 className="m-0 text-[1.35rem] font-bold text-[#F9F7F2]">
              One skill can lead to another.
            </h3>
          </div>

          <NavLink
            to="/register"
            className="group inline-flex shrink-0 items-center gap-[0.7rem] rounded-lg bg-[#F9F7F2] px-[1.2rem] py-3 text-[0.9rem] font-bold text-[#174C4F] no-underline transition-all duration-200 hover:bg-[#E58B73] max-[576px]:w-full max-[576px]:justify-center"
          >
            Create your profile
            <span className="inline-block text-[#E58B73] transition-transform duration-200 group-hover:translate-x-[3px]">
              →
            </span>
          </NavLink>

        </div>

      </div>
    </section>
  )
}

export default WhySkillSwap
