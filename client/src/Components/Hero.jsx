
import { NavLink } from 'react-router-dom'

function Hero() {
  return (
    <section className="flex min-h-[90vh] flex-col items-center overflow-hidden bg-[#F9F7F2] max-[991px]:min-h-[auto] max-[991px]:pt-[55px] max-[576px]:pt-[45px]">

      <div className="mb-5 flex w-full max-w-[950px] flex-col items-center px-6 pb-[35px] pt-[15px] text-center max-[991px]:pb-[55px] max-[576px]:px-[18px] max-[576px]:pb-10">

        <p className="hero-reveal mb-4 text-[0.8rem] font-bold tracking-[3px] text-[#E58B73]">
          LEARN • TEACH • CONNECT
        </p>

        <h1 className="hero-reveal hero-delay-1 mb-4 text-[clamp(2.7rem,4.5vw,4rem)] font-bold leading-[1.12] tracking-[-2px] text-[#174C4F] max-[576px]:text-[2.7rem] max-[576px]:tracking-[-1.5px]">
          Your skills have value.
          <br />
          <span className="text-[#E58B73]">Share them.</span>
        </h1>

        <p className="hero-reveal hero-delay-2 mx-auto mb-6 max-w-[580px] text-[1.05rem] leading-[1.65] text-[#5C6666] max-[576px]:text-[0.95rem]">
          SkillSwap connects people who want to teach what they know
          with people who want to learn something new.
        </p>

        <div className="hero-reveal hero-delay-3 flex flex-wrap items-center justify-center gap-[0.85rem]">

          <NavLink
            to="/register"
            className="rounded-lg border-2 border-[#174C4F] bg-[#174C4F] px-[1.6rem] py-3 font-semibold text-[#F9F7F2] no-underline transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:border-[#E58B73] hover:bg-[#E58B73] hover:text-[#174C4F]"
          >
            Get Started
          </NavLink>

          <NavLink
            to="/explore"
            className="rounded-lg border-2 border-[#174C4F] bg-transparent px-[1.6rem] py-3 font-semibold text-[#174C4F] no-underline transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:bg-[#F3E7D3]"
          >
            Explore Skills
          </NavLink>

        </div>

      </div>

      <div className="hero-reveal hero-delay-4 mt-auto w-full px-5 max-[576px]:px-3">

        <div className="mx-auto flex h-[310px] w-full max-w-[1050px] items-end justify-center gap-[25px] max-[991px]:h-[260px] max-[991px]:max-w-[800px] max-[991px]:gap-[18px] max-[576px]:h-[190px] max-[576px]:gap-[9px]">

          <div className="relative flex h-[320px] w-1/2 shrink items-end justify-center overflow-visible rounded-t-[18px] border-2 border-[#174C4F] bg-[#E58B73] [transform:rotate(-4deg)] max-[991px]:h-[200px] max-[576px]:h-[145px] max-[576px]:w-[32%] max-[576px]:rounded-t-xl">

            <img
              src="/img1.png"
              alt="SkillSwap community member"
              className="hero-float-1 absolute bottom-0 z-[2] h-[115%] w-[115%] object-cover object-bottom max-[576px]:h-[115%] max-[576px]:w-[125%]"
            />

          </div>

          <div className="relative z-[2] flex h-[275px] w-1/2 shrink items-end justify-center overflow-visible rounded-t-[18px] border-2 border-[#174C4F] bg-[#A9D4BD] max-[991px]:h-[235px] max-[576px]:h-[170px] max-[576px]:w-[32%] max-[576px]:rounded-t-xl">

            <img
              src="/img2.png"
              alt="SkillSwap community member"
              className="hero-float-2 absolute bottom-0 z-[2] h-[130%] w-[115%] object-cover object-bottom max-[576px]:h-[115%] max-[576px]:w-[125%]"
            />

          </div>

          <div className="relative flex h-[320px] w-1/2 shrink items-end justify-center overflow-visible rounded-t-[18px] border-2 border-[#174C4F] bg-[#8BCFD0] [transform:rotate(4deg)] max-[991px]:h-[200px] max-[576px]:h-[145px] max-[576px]:w-[32%] max-[576px]:rounded-t-xl">

            <img
              src="/img3.png"
              alt="SkillSwap community member"
              className="hero-float-3 absolute bottom-0 z-[2] h-[115%] w-[115%] object-cover object-bottom max-[576px]:h-[115%] max-[576px]:w-[125%]"
            />

          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero
