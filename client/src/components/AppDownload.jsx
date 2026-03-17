import { useClerk } from '@clerk/clerk-react'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const AppDownload = () => {

  const { openSignIn } = useClerk()
  const { setShowRecruiterLogin } = useContext(AppContext)

  return (
    <div className="bg-indigo-600 mt-20">

      <div className="max-w-6xl mx-auto px-6 py-16 text-center text-white">

        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to take the next step in your career?
        </h2>

        <p className="mt-4 text-white/90 max-w-2xl mx-auto">
          Create your profile, upload your resume, and apply to thousands of
          opportunities from top companies worldwide.
        </p>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">

          {/* USER LOGIN */}
          <button
            onClick={() => openSignIn()}
            className="bg-white text-indigo-600 font-semibold px-8 py-3 rounded-xl hover:bg-gray-100 transition"
          >
            Get Started
          </button>

          {/* RECRUITER LOGIN */}
          <button
            onClick={() => setShowRecruiterLogin(true)}
            className="border border-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-indigo-600 transition"
          >
            Post a Job
          </button>

        </div>

      </div>

    </div>
  )
}

export default AppDownload