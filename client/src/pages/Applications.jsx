import { useContext, useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import moment from 'moment'
import Footer from '../components/Footer'
import { AppContext } from '../context/AppContext'
import { useAuth, useUser } from '@clerk/clerk-react'
import axios from 'axios'
import { toast } from 'react-toastify'
import Loading from '../components/Loading'

const Applications = () => {

  const { user } = useUser()
  const { getToken } = useAuth()

  const [isEdit, setIsEdit] = useState(false)
  const [resume, setResume] = useState(null)
  const [isUploading, setIsUploading] = useState(false)

  const {
    backendUrl,
    userData,
    userApplications,
    fetchUserData,
    fetchUserApplications
  } = useContext(AppContext)

  // ⭐ FILE SELECT VALIDATION
  const handleResumeSelect = (e) => {

    const file = e.target.files[0]
    if (!file) return

    if (file.type !== 'application/pdf') {
      toast.error('Only PDF resume allowed')
      return
    }

    if (file.size > 3 * 1024 * 1024) {
      toast.error('Resume must be under 3MB')
      return
    }

    setResume(file)
  }

  // ⭐ UPLOAD
  const updateResume = async () => {

    if (!resume) {
      toast.error('Select resume first')
      return
    }

    try {

      setIsUploading(true)

      const formData = new FormData()
      formData.append('resume', resume)

      const token = await getToken()

      const { data } = await axios.post(
        backendUrl + '/api/users/update-resume',
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      )

      if (data.success) {
        toast.success('Resume updated')
        await fetchUserData()
        setIsEdit(false)
        setResume(null)
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsUploading(false)
    }
  }

  useEffect(() => {
    if (user) fetchUserApplications()
  }, [user])

  return userData ? (
    <>
      <Navbar />

      <div className="bg-slate-50 min-h-screen py-10">

        <div className="max-w-6xl mx-auto px-4">

          <h1 className="text-3xl font-bold text-slate-800 mb-8">
            My Applications
          </h1>

          {/* RESUME CARD */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm mb-10">

            <h2 className="font-semibold text-lg text-slate-700 mb-4">
              Resume
            </h2>

            {
              isEdit || !userData.resume
                ? (
                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">

                    <label className="cursor-pointer border-2 border-dashed border-indigo-300 bg-indigo-50 px-6 py-6 rounded-xl text-center w-full sm:w-auto">
                      <p className="text-indigo-600 font-medium">
                        {resume ? resume.name : 'Click to upload PDF'}
                      </p>
                      <input
                        hidden
                        type="file"
                        accept="application/pdf"
                        onChange={handleResumeSelect}
                      />
                    </label>

                    <button
                      onClick={updateResume}
                      disabled={isUploading}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl font-semibold transition"
                    >
                      {isUploading ? 'Uploading...' : 'Save'}
                    </button>

                    {
                      userData.resume &&
                      <button
                        onClick={() => {
                          setIsEdit(false)
                          setResume(null)
                        }}
                        className="text-slate-500"
                      >
                        Cancel
                      </button>
                    }

                  </div>
                )
                : (
                  <div className="flex flex-wrap items-center gap-4">

                    <a
                      href={userData.resume}
                      target="_blank"
                      className="bg-indigo-50 text-indigo-700 px-5 py-2 rounded-xl font-medium"
                    >
                      View Resume
                    </a>

                    <button
                      onClick={() => setIsEdit(true)}
                      className="border px-5 py-2 rounded-xl text-slate-600 hover:bg-slate-100"
                    >
                      Edit
                    </button>

                  </div>
                )
            }

          </div>

          {/* APPLICATION TABLE */}
          <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">

            <div className="px-6 py-4 border-b font-semibold text-slate-700">
              Jobs Applied
            </div>

            {
              userApplications.length === 0
                ? (
                  <div className="p-10 text-center text-slate-500">
                    You have not applied to any jobs yet.
                  </div>
                )
                : (
                  <div className="overflow-x-auto">

                    <table className="w-full text-sm">

                      <thead className="bg-slate-50 text-slate-600">
                        <tr>
                          <th className="py-4 px-6 text-left">Company</th>
                          <th className="py-4 px-6 text-left">Role</th>
                          <th className="py-4 px-6 text-left max-sm:hidden">Location</th>
                          <th className="py-4 px-6 text-left max-sm:hidden">Applied</th>
                          <th className="py-4 px-6 text-left">Status</th>
                        </tr>
                      </thead>

                      <tbody className="divide-y">

                        {userApplications.map((job, index) => (

                          <tr key={index} className="hover:bg-slate-50">

                            <td className="py-4 px-6 flex items-center gap-3">
                              <img
                                className="w-9 h-9 object-contain border rounded"
                                src={job.companyId.image}
                              />
                              <span className="font-medium text-slate-700">
                                {job.companyId.name}
                              </span>
                            </td>

                            <td className="py-4 px-6 text-slate-600">
                              {job.jobId.title}
                            </td>

                            <td className="py-4 px-6 text-slate-500 max-sm:hidden">
                              {job.jobId.location}
                            </td>

                            <td className="py-4 px-6 text-slate-400 max-sm:hidden">
                              {moment(job.date).format('ll')}
                            </td>

                            <td className="py-4 px-6">
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold
                                ${job.status === 'Accepted'
                                  ? 'bg-green-100 text-green-700'
                                  : job.status === 'Rejected'
                                    ? 'bg-red-100 text-red-700'
                                    : 'bg-indigo-100 text-indigo-700'
                                }`}>
                                {job.status}
                              </span>
                            </td>

                          </tr>

                        ))}

                      </tbody>

                    </table>

                  </div>
                )
            }

          </div>

        </div>

      </div>

      <Footer />
    </>
  ) : <Loading />
}

export default Applications