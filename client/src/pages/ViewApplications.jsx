import { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import Loading from '../components/Loading'

const ViewApplications = () => {

  const { backendUrl, companyToken } = useContext(AppContext)

  const [applicants, setApplicants] = useState([])
  const [openMenu, setOpenMenu] = useState(null)

  const fetchCompanyJobApplications = async () => {
    try {

      const { data } = await axios.get(
        backendUrl + '/api/company/applicants',
        { headers: { token: companyToken } }
      )

      if (data.success) {
        setApplicants(data.applications ? data.applications.reverse() : [])
      } else {
        toast.error(data.message)
        setApplicants([])
      }

    } catch (error) {
      toast.error(error.message)
      setApplicants([])
    }
  }

  // change status
  const changeJobApplicationStatus = async (id, status) => {
    try {

      const { data } = await axios.post(
        backendUrl + '/api/company/change-status',
        { id, status },
        { headers: { token: companyToken } }
      )

      if (data.success) {
        toast.success("Status updated")
        setOpenMenu(null)
        fetchCompanyJobApplications()
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (companyToken) {
      fetchCompanyJobApplications()
    }
  }, [companyToken])

  if (!applicants) return <Loading />

  if (applicants.length === 0) {
    return (
      <div className='flex items-center justify-center h-[70vh]'>
        <p className='text-2xl font-semibold text-gray-500'>
          No Applications Available
        </p>
      </div>
    )
  }

  return (
    <div className='container mx-auto px-4 py-8'>

      <h2 className='text-3xl font-bold text-gray-800 mb-6'>
        Job Applications
      </h2>

      <div className='bg-white rounded-2xl shadow-md border'>
        <table className='w-full text-sm'>

          <thead className='bg-gray-50 text-gray-600 uppercase tracking-wider text-xs'>
            <tr>
              <th className='py-4 px-6 text-left'>#</th>
              <th className='py-4 px-6 text-left'>Candidate</th>
              <th className='py-4 px-6 text-left max-sm:hidden'>Job</th>
              <th className='py-4 px-6 text-left max-sm:hidden'>Location</th>
              <th className='py-4 px-6 text-left'>Resume</th>
              <th className='py-4 px-6 text-left'>Status</th>
            </tr>
          </thead>

          <tbody className='divide-y'>
            {applicants
              .filter(item => item.jobId && item.userId)
              .map((applicant, index) => (

                <tr key={applicant._id} className='hover:bg-gray-50 transition'>

                  <td className='py-4 px-6 font-medium text-gray-500'>
                    {index + 1}
                  </td>

                  <td className='py-4 px-6 flex items-center gap-3'>
                    <img
                      className='w-11 h-11 rounded-full object-cover border'
                      src={applicant.userId.image}
                      alt=""
                    />
                    <p className='font-semibold text-gray-800'>
                      {applicant.userId.name}
                    </p>
                  </td>

                  <td className='py-4 px-6 text-gray-600 max-sm:hidden'>
                    {applicant.jobId.title}
                  </td>

                  <td className='py-4 px-6 text-gray-500 max-sm:hidden'>
                    {applicant.jobId.location}
                  </td>

                  <td className='py-4 px-6'>
                    <a
                      href={applicant.userId.resume}
                      target='_blank'
                      className='inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-100 transition'
                    >
                      View
                      <img className='w-4' src={assets.resume_download_icon} alt="" />
                    </a>
                  </td>

                  <td className='py-4 px-6 relative'>

                    {applicant.status === "Pending" ? (

                      <div className='relative inline-block'>

                        <button
                          onClick={() =>
                            setOpenMenu(openMenu === applicant._id ? null : applicant._id)
                          }
                          className='px-3 py-1.5 border rounded-lg text-gray-600 hover:bg-gray-100 transition'
                        >
                          Action
                        </button>

                        {openMenu === applicant._id && (
                          <div className='absolute right-0 mt-2 w-36 bg-white border rounded-xl shadow-lg overflow-hidden z-50'>

                            <button
                              onClick={() =>
                                changeJobApplicationStatus(applicant._id, 'Accepted')
                              }
                              className='w-full text-left px-4 py-2 text-green-600 hover:bg-green-50'
                            >
                              Accept
                            </button>

                            <button
                              onClick={() =>
                                changeJobApplicationStatus(applicant._id, 'Rejected')
                              }
                              className='w-full text-left px-4 py-2 text-red-600 hover:bg-red-50'
                            >
                              Reject
                            </button>

                          </div>
                        )}

                      </div>

                    ) : (

                      <span
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold
                          ${
                            applicant.status === 'Accepted'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-600'
                          }`}
                      >
                        {applicant.status}
                      </span>

                    )}

                  </td>

                </tr>

              ))}
          </tbody>

        </table>
      </div>

    </div>
  )
}

export default ViewApplications