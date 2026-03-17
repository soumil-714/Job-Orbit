import { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { assets, JobCategories, JobLocations } from '../assets/assets'
import JobCard from './JobCard'

const JobListing = () => {

    const { isSearched, searchFilter, setSearchFilter, jobs } = useContext(AppContext)

    const [showFilter, setShowFilter] = useState(false)
    const [currentPage, setCurrentPage] = useState(1)
    const [selectedCategories, setSelectedCategories] = useState([])
    const [selectedLocations, setSelectedLocations] = useState([])

    const [filteredJobs, setFilteredJobs] = useState(jobs)

    const handleCategoryChange = (category) => {
        setSelectedCategories(
            prev => prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
        )
    }

    const handleLocationChange = (location) => {
        setSelectedLocations(
            prev => prev.includes(location) ? prev.filter(c => c !== location) : [...prev, location]
        )
    }

    useEffect(() => {

        const matchesCategory = job => selectedCategories.length === 0 || selectedCategories.includes(job.category)

        const matchesLocation = job => selectedLocations.length === 0 || selectedLocations.includes(job.location)

        const matchesTitle = job => searchFilter.title === "" || job.title.toLowerCase().includes(searchFilter.title.toLowerCase())

        const matchesSearchLocation = job => searchFilter.location === "" || job.location.toLowerCase().includes(searchFilter.location.toLowerCase())

        const newFilteredJobs = jobs.slice().reverse().filter(
            job => matchesCategory(job) && matchesLocation(job) && matchesTitle(job) && matchesSearchLocation(job)
        )

        setFilteredJobs(newFilteredJobs)
        setCurrentPage(1)
    }, [jobs, selectedCategories, selectedLocations, searchFilter])

    return (
  <div className="bg-slate-50 py-10">

    <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-8">

      {/* SIDEBAR */}
      <aside className="lg:w-1/4">

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sticky top-24">

          {/* Current Search */}
          {
            isSearched && (searchFilter.title || searchFilter.location) && (
              <div className="mb-6">
                <h3 className="font-semibold text-slate-800 mb-3">
                  Active Search
                </h3>

                <div className="flex flex-wrap gap-2">

                  {searchFilter.title && (
                    <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                      {searchFilter.title}
                      <img
                        onClick={() => setSearchFilter(prev => ({ ...prev, title: "" }))}
                        className="cursor-pointer h-3"
                        src={assets.cross_icon}
                      />
                    </span>
                  )}

                  {searchFilter.location && (
                    <span className="bg-sky-50 text-sky-700 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                      {searchFilter.location}
                      <img
                        onClick={() => setSearchFilter(prev => ({ ...prev, location: "" }))}
                        className="cursor-pointer h-3"
                        src={assets.cross_icon}
                      />
                    </span>
                  )}

                </div>
              </div>
            )
          }

          {/* Category */}
          <div className="mb-8">
            <h4 className="font-semibold text-slate-800 mb-3">
              Categories
            </h4>

            <div className="space-y-2">
              {JobCategories.map((category, index) => (
                <label key={index} className="flex items-center gap-3 text-sm text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    className="accent-indigo-600"
                    onChange={() => handleCategoryChange(category)}
                    checked={selectedCategories.includes(category)}
                  />
                  {category}
                </label>
              ))}
            </div>
          </div>

          {/* Location */}
          <div>
            <h4 className="font-semibold text-slate-800 mb-3">
              Locations
            </h4>

            <div className="space-y-2">
              {JobLocations.map((location, index) => (
                <label key={index} className="flex items-center gap-3 text-sm text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    className="accent-indigo-600"
                    onChange={() => handleLocationChange(location)}
                    checked={selectedLocations.includes(location)}
                  />
                  {location}
                </label>
              ))}
            </div>
          </div>

        </div>

      </aside>

      {/* JOB LIST */}
      <section className="lg:w-3/4">

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-800">
            Latest Opportunities
          </h2>
          <p className="text-slate-500 mt-1">
            Discover jobs from top companies worldwide
          </p>
        </div>

        {/* grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredJobs
            .slice((currentPage - 1) * 6, currentPage * 6)
            .map((job, index) => (
              <JobCard key={index} job={job} />
            ))}
        </div>

        {/* Pagination */}
        {filteredJobs.length > 0 && (
          <div className="flex justify-center mt-12 gap-2">

            <button
              onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
              className="px-3 py-2 border rounded-lg hover:bg-slate-100"
            >
              Prev
            </button>

            {Array.from({ length: Math.ceil(filteredJobs.length / 6) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`w-10 h-10 rounded-lg border font-medium
                  ${currentPage === index + 1
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'text-slate-600 hover:bg-slate-100'
                  }`}
              >
                {index + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(Math.min(currentPage + 1, Math.ceil(filteredJobs.length / 6)))}
              className="px-3 py-2 border rounded-lg hover:bg-slate-100"
            >
              Next
            </button>

          </div>
        )}

      </section>

    </div>

  </div>
)
}

export default JobListing