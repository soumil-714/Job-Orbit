import { useContext, useRef } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'

const Hero = () => {

  const { setSearchFilter, setIsSearched } = useContext(AppContext)

  const titleRef = useRef(null)
  const locationRef = useRef(null)

  const onSearch = () => {
    setSearchFilter({
      title: titleRef.current.value,
      location: locationRef.current.value
    })
    setIsSearched(true)
  }

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">

      {/* glow background */}
      <div className="absolute w-[500px] h-[500px] bg-white/20 blur-3xl rounded-full -top-40 -left-40"></div>
      <div className="absolute w-[500px] h-[500px] bg-pink-400/30 blur-3xl rounded-full -bottom-40 -right-40"></div>

      <div className="relative max-w-7xl mx-auto px-4 py-20">

        {/* heading */}
        <div className="text-center text-white max-w-3xl mx-auto">

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Discover Jobs That  
            <span className="block text-yellow-300">
              Shape Your Future
            </span>
          </h1>

          <p className="mt-6 text-white/90 text-sm md:text-base">
            Explore thousands of opportunities from top global companies.
            Apply faster, track applications, and grow your career with JobOrbit.
          </p>

        </div>

        {/* search card */}
        <div className="mt-12 bg-white rounded-2xl shadow-2xl p-4 md:p-6 flex flex-col md:flex-row gap-4 items-center max-w-4xl mx-auto">

          <div className="flex items-center gap-3 w-full border rounded-xl px-4 py-3">
            <img className="h-5 opacity-60" src={assets.search_icon} />
            <input
              ref={titleRef}
              type="text"
              placeholder="Job title, keyword..."
              className="outline-none w-full"
            />
          </div>

          <div className="flex items-center gap-3 w-full border rounded-xl px-4 py-3">
            <img className="h-5 opacity-60" src={assets.location_icon} />
            <input
              ref={locationRef}
              type="text"
              placeholder="City or remote"
              className="outline-none w-full"
            />
          </div>

          <button
            onClick={onSearch}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-3 rounded-xl font-semibold shadow transition w-full md:w-auto"
          >
            Search Jobs
          </button>

        </div>

        {/* stats */}
        {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14 text-white text-center max-w-4xl mx-auto">

          <div>
            <h3 className="text-3xl font-bold">10K+</h3>
            <p className="text-white/80 text-sm">Jobs Posted</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">8K+</h3>
            <p className="text-white/80 text-sm">Active Candidates</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">1.5K+</h3>
            <p className="text-white/80 text-sm">Companies</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">95%</h3>
            <p className="text-white/80 text-sm">Success Rate</p>
          </div>

        </div> */}

      </div>
    </div>
  )
}

export default Hero