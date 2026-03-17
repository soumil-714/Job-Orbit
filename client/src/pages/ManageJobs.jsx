import { useContext, useEffect, useState } from 'react'
import moment from 'moment'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import Loading from '../components/Loading'

const ManageJobs = () => {

  const navigate = useNavigate()

  const [jobs, setJobs] = useState(null)

  const { backendUrl, companyToken, fetchJobs } = useContext(AppContext)

  // ✅ Fetch Company Jobs
  const fetchCompanyJobs = async () => {
    try {

      const { data } = await axios.get(
        backendUrl + '/api/company/list-jobs',
        { headers: { token: companyToken } }
      )

      if (data.success) {
        setJobs(data.jobsData.reverse())
      } else {
        toast.error(data.message)
        setJobs([])
      }

    } catch (error) {
      toast.error(error.message)
      setJobs([])
    }
  }

  // ✅ Change Visibility API
  const changeJobVisiblity = async (id) => {
    try {

      const { data } = await axios.post(
        backendUrl + '/api/company/change-visiblity',
        { id },
        { headers: { token: companyToken } }
      )

      if (data.success) {
        toast.success(data.message || "Job Status Updated")
        return true
      } else {
        toast.error(data.message)
        return false
      }

    } catch (error) {
      toast.error(error.message)
      return false
    }
  }

  useEffect(() => {
    if (companyToken) {
      fetchCompanyJobs()
    }
  }, [companyToken])

  if (jobs === null) return <Loading />

  if (jobs.length === 0) {
    return (
      <div className='flex items-center justify-center h-[70vh]'>
        <p className='text-2xl font-semibold text-gray-500'>
          No Jobs Available
        </p>
      </div>
    )
  }

  return (
    <div className='container mx-auto px-4 py-8 max-w-6xl'>

      <div className='flex items-center justify-between mb-6'>
        <h2 className='text-3xl font-bold text-gray-800'>
          Manage Jobs
        </h2>

        <button
          onClick={() => navigate('/dashboard/add-job')}
          className='bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-xl shadow transition'
        >
          + Add Job
        </button>
      </div>

      <div className='bg-white border rounded-2xl shadow-md overflow-hidden'>
        <div className='overflow-x-auto'>
          <table className='w-full text-sm'>

            <thead className='bg-gray-50 text-gray-600 uppercase tracking-wider text-xs'>
              <tr>
                <th className='py-4 px-6 text-left max-sm:hidden'>#</th>
                <th className='py-4 px-6 text-left'>Job</th>
                <th className='py-4 px-6 text-left max-sm:hidden'>Date</th>
                <th className='py-4 px-6 text-left max-sm:hidden'>Location</th>
                <th className='py-4 px-6 text-center'>Applicants</th>
                <th className='py-4 px-6 text-left'>Visibility</th>
              </tr>
            </thead>

            <tbody className='divide-y'>
              {jobs.map((job, index) => (

                <tr key={job._id} className='hover:bg-gray-50 transition'>

                  <td className='py-4 px-6 text-gray-500 max-sm:hidden'>
                    {index + 1}
                  </td>

                  <td className='py-4 px-6 font-semibold text-gray-800'>
                    {job.title}
                  </td>

                  <td className='py-4 px-6 text-gray-500 max-sm:hidden'>
                    {moment(job.date).format('ll')}
                  </td>

                  <td className='py-4 px-6 text-gray-500 max-sm:hidden'>
                    {job.location}
                  </td>

                  <td className='py-4 px-6 text-center'>
                    <span className='bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full text-xs'>
                      {job.applicants}
                    </span>
                  </td>

                  {/* ✅ TOGGLE WITH GLOBAL REFRESH */}
                  <td className="py-4 px-6">
                    <button
                      onClick={async () => {

                        const oldVisible = job.visible

                        // optimistic UI
                        setJobs(prev =>
                          prev.map(j =>
                            j._id === job._id
                              ? { ...j, visible: !j.visible }
                              : j
                          )
                        )

                        const success = await changeJobVisiblity(job._id)

                        if (success) {

                          await fetchCompanyJobs()
                          await fetchJobs()     // ⭐ GLOBAL REFRESH

                        } else {

                          setJobs(prev =>
                            prev.map(j =>
                              j._id === job._id
                                ? { ...j, visible: oldVisible }
                                : j
                            )
                          )
                        }

                      }}
                      className={`w-12 h-7 flex items-center rounded-full p-1 transition duration-300
                        ${job.visible ? "bg-green-500 justify-end" : "bg-gray-300 justify-start"}`}
                    >
                      <div className="w-5 h-5 bg-white rounded-full shadow transition"></div>
                    </button>
                  </td>

                </tr>

              ))}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  )
}

export default ManageJobs