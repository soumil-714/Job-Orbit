import { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import Loading from '../components/Loading'
import Navbar from '../components/Navbar'
import { assets } from '../assets/assets'
import kconvert from 'k-convert';
import moment from 'moment';
import JobCard from '../components/JobCard'
import Footer from '../components/Footer'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useAuth, useClerk } from '@clerk/clerk-react'

const ApplyJob = () => {

  const { id } = useParams()

  const { getToken } = useAuth()

  const navigate = useNavigate()

  const [JobData, setJobData] = useState(null)
  const [isAlreadyApplied, setIsAlreadyApplied] = useState(false)

  const { jobs, backendUrl, userData, userApplications, fetchUserApplications } = useContext(AppContext)
  const { openSignIn } = useClerk()

  const fetchJob = async () => {

    try {

      const { data } = await axios.get(backendUrl + `/api/jobs/${id}`)

      if (data.success) {
        setJobData(data.job)
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
    }

  }

  const applyHandler = async () => {
    try {

      if (!userData) {
      toast.error('Please login to apply')
      openSignIn()   
      return
      }

      if (!userData.resume) {
        navigate('/applications')
        return toast.error('Upload resume to apply')
      }

      const token = await getToken()

      const { data } = await axios.post(backendUrl + '/api/users/apply',
        { jobId: JobData._id },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      if (data.success) {
        toast.success(data.message)
        fetchUserApplications()
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
    }
  }

  const checkAlreadyApplied = () => {

    const hasApplied = userApplications.some(item => item.jobId._id === JobData._id)
    setIsAlreadyApplied(hasApplied)

  }

  useEffect(() => {
    fetchJob()
  }, [id])

  useEffect(() => {
    if (userApplications.length > 0 && JobData) {
      checkAlreadyApplied()
    }
  }, [JobData, userApplications, id])

  return JobData ? (
    <>
  <Navbar />

  <div className="bg-slate-50 min-h-screen py-10">

    <div className="max-w-7xl mx-auto px-4">

      {/* JOB HEADER */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 mb-8">

        <div className="flex flex-col lg:flex-row justify-between gap-6">

          {/* LEFT */}
          <div className="flex gap-5 items-start">

            <img
              className="w-20 h-20 object-contain border rounded-xl p-3 bg-white"
              src={JobData.companyId.image}
            />

            <div>

              <h1 className="text-3xl font-bold text-slate-800">
                {JobData.title}
              </h1>

              <p className="text-slate-500 mt-1">
                {JobData.companyId.name}
              </p>

              {/* META */}
              <div className="flex flex-wrap gap-3 mt-4 text-sm">

                <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">
                  {JobData.location}
                </span>

                <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
                  {JobData.level}
                </span>

                <span className="bg-sky-50 text-sky-700 px-3 py-1 rounded-full">
                  ₹ {kconvert.convertTo(JobData.salary)}
                </span>

                <span className="text-slate-400">
                  Posted {moment(JobData.date).fromNow()}
                </span>

              </div>

            </div>

          </div>

          {/* RIGHT APPLY */}
          <div className="flex flex-col justify-center">

            <button
              onClick={applyHandler}
              className={`px-10 py-3 rounded-xl font-semibold shadow transition
                ${isAlreadyApplied
                  ? 'bg-slate-300 text-slate-600 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
            >
              {isAlreadyApplied ? 'Already Applied' : 'Apply Now'}
            </button>

          </div>

        </div>

      </div>

      {/* CONTENT */}
      <div className="flex flex-col lg:flex-row gap-10">

        {/* DESCRIPTION */}
        <div className="lg:w-2/3">

          <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-8">

            <h2 className="text-2xl font-bold text-slate-800 mb-6">
              Job Description
            </h2>

            <div
              className="prose max-w-none text-slate-600"
              dangerouslySetInnerHTML={{ __html: JobData.description }}
            ></div>

            <button
              onClick={applyHandler}
              className={`mt-10 px-10 py-3 rounded-xl font-semibold transition
                ${isAlreadyApplied
                  ? 'bg-slate-300 text-slate-600'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
            >
              {isAlreadyApplied ? 'Already Applied' : 'Apply Now'}
            </button>

          </div>

        </div>

        {/* MORE JOBS */}
        <aside className="lg:w-1/3">

          <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-6 sticky top-24">

            <h3 className="font-bold text-slate-800 mb-5">
              More jobs from {JobData.companyId.name}
            </h3>

            <div className="space-y-5">

              {jobs
                .filter(job => job._id !== JobData._id && job.companyId._id === JobData.companyId._id)
                .filter(job => {
                  const appliedIds = new Set(userApplications.map(app => app.jobId && app.jobId._id))
                  return !appliedIds.has(job._id)
                })
                .slice(0, 4)
                .map((job, index) => (
                  <JobCard key={index} job={job} />
                ))}

            </div>

          </div>

        </aside>

      </div>

    </div>

  </div>

  <Footer />
</>
  ) : (
    <Loading />
  )
}

export default ApplyJob