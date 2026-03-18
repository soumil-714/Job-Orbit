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

  const changeJobVisiblity = async (id) => {
    try {

      const { data } = await axios.post(
        backendUrl + '/api/company/change-visiblity',
        { id },
        { headers: { token: companyToken } }
      )

      if (data.success) return true
      else {
        toast.error(data.message)
        return false
      }

    } catch (error) {
      toast.error(error.message)
      return false
    }
  }

  // ⭐ DELETE FUNCTION
  const deleteJob = async (id) => {

    if (!window.confirm("Delete this job permanently?")) return

    try {

      const { data } = await axios.post(
        backendUrl + '/api/company/delete-job',
        { id },
        { headers: { token: companyToken } }
      )

      if (data.success) {
        toast.success(data.message)

        // remove from UI instantly
        setJobs(prev => prev.filter(j => j._id !== id))

        await fetchJobs()

      } else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (companyToken) fetchCompanyJobs()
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
          className='bg-blue-600 text-white px-5 py-2.5 rounded-xl'
        >
          + Add Job
        </button>
      </div>

      <div className='bg-white border rounded-2xl shadow-md overflow-hidden'>
        <div className='overflow-x-auto'>
          <table className='w-full text-sm'>

            <thead className='bg-gray-50 text-xs uppercase'>
              <tr>
                <th className='py-4 px-6'>#</th>
                <th className='py-4 px-6'>Job</th>
                <th className='py-4 px-6'>Type</th>
                <th className='py-4 px-6'>Salary</th>
                <th className='py-4 px-6'>Date</th>
                <th className='py-4 px-6'>Applicants</th>
                <th className='py-4 px-6'>Visibility</th>
                <th className='py-4 px-6'>Delete</th>
              </tr>
            </thead>

            <tbody>
              {jobs.map((job, index) => (

                <tr key={job._id} className='border-t'>

                  <td className='py-4 px-6'>{index + 1}</td>

                  <td className='py-4 px-6 font-semibold'>
                    {job.title}
                  </td>

                  <td className='py-4 px-6'>
                    {job.jobType}
                  </td>

                  <td className='py-4 px-6'>
                    ₹{job.salary} / {job.salaryType === "Monthly" ? "mo" : "yr"}
                  </td>

                  <td className='py-4 px-6'>
                    {moment(job.date).format('ll')}
                  </td>

                  <td className='py-4 px-6'>
                    {job.applicants}
                  </td>

                  <td className='py-4 px-6'>
                    <button
                      onClick={async () => {

                        const oldVisible = job.visible

                        setJobs(prev =>
                          prev.map(j =>
                            j._id === job._id
                              ? { ...j, visible: !j.visible }
                              : j
                          )
                        )

                        const success = await changeJobVisiblity(job._id)

                        if (!success) {
                          setJobs(prev =>
                            prev.map(j =>
                              j._id === job._id
                                ? { ...j, visible: oldVisible }
                                : j
                            )
                          )
                        }

                      }}
                      className={`w-12 h-7 flex items-center rounded-full p-1
                      ${job.visible ? "bg-green-500 justify-end" : "bg-gray-300"}`}
                    >
                      <div className='w-5 h-5 bg-white rounded-full'></div>
                    </button>
                  </td>

                  <td className='py-4 px-6'>
                    <button
                      onClick={() => deleteJob(job._id)}
                      className='bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm'
                    >
                      Delete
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