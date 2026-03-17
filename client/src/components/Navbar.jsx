import { useContext } from 'react'
import { assets } from '../assets/assets'
import { useClerk, UserButton, useUser } from '@clerk/clerk-react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Navbar = () => {

  const { openSignIn } = useClerk()
  const { user } = useUser()

  const navigate = useNavigate()

  const { setShowRecruiterLogin } = useContext(AppContext)

  return (
    <div className="sticky top-0 z-50">

      <div className="bg-white/70 backdrop-blur-xl border-b border-white/20 shadow-sm">

        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

          {/* LOGO */}
          <img
            onClick={() => navigate('/')}
            src={assets.job_orbit_logo}
            className="w-36 cursor-pointer"
            alt="JobOrbit"
          />

          {/* RIGHT */}
          {user ? (
            <div className="flex items-center gap-6">

              <Link
                to="/applications"
                className="relative font-medium text-gray-600 hover:text-indigo-600 transition
                after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-indigo-600
                after:left-0 after:-bottom-1 hover:after:w-full after:transition-all"
              >
                Applied Jobs
              </Link>

              <div className="hidden sm:flex items-center gap-2 text-gray-600">
                <span className="text-sm">Welcome</span>
                <span className="font-semibold text-gray-800">
                  {user.firstName}
                </span>
              </div>

              <UserButton />

            </div>
          ) : (
            <div className="flex items-center gap-4">

              <button
                onClick={() => setShowRecruiterLogin(true)}
                className="font-medium text-gray-600 hover:text-indigo-600 transition"
              >
                Recruiter
              </button>

              <button
                onClick={() => openSignIn()}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-full font-semibold shadow-md transition"
              >
                Login
              </button>

            </div>
          )}

        </div>

      </div>

    </div>
  )
}

export default Navbar