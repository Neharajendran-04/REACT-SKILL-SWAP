
import { useNavigate } from 'react-router-dom'

function PageNotFound() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#F9F7F2] flex items-center justify-center px-4 sm:px-6 py-10">
      <div className="w-full max-w-xl mx-auto text-center">


        <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold text-[#174C4F] tracking-tight mt-2">
          404
        </h1>

        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#174C4F] mt-3">
          Oops! Lost your way?
        </h2>

        <p className="text-sm sm:text-base text-[#5C6666] mt-4 leading-7 max-w-md mx-auto">
          Looks like this page doesn't exist or may have been moved.
          Let's get you back to sharing skills!
        </p>

        <button
          onClick={() => navigate('/')}
          className="mt-7 bg-[#174C4F] hover:bg-[#103B3D] text-white px-7 py-3 sm:px-8 sm:py-3.5 rounded-xl text-sm sm:text-base font-medium transition-all duration-300 hover:-translate-y-1"
        >
          Back to Home →
        </button>

        <p className="text-xs sm:text-sm text-[#8B9692] mt-9">
          SkillSwap — Your skills have value. Share them.
        </p>

      </div>
    </div>
  )
}

export default PageNotFound
