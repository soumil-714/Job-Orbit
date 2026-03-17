import { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const RecruiterLogin = () => {

  const navigate = useNavigate()

  const [state, setState] = useState('Login')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')
  const [image, setImage] = useState(false)
  const [isTextDataSubmited, setIsTextDataSubmited] = useState(false)

  const { setShowRecruiterLogin, backendUrl, setCompanyToken, setCompanyData } = useContext(AppContext)

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    if (state === "Sign Up" && !isTextDataSubmited) {
      return setIsTextDataSubmited(true)
    }

    try {

      if (state === "Login") {

        const { data } = await axios.post(
          backendUrl + '/api/company/login',
          { email, password }
        )

        if (data.success) {
          setCompanyData(data.company)
          setCompanyToken(data.token)
          localStorage.setItem('companyToken', data.token)
          setShowRecruiterLogin(false)
          navigate('/dashboard')
        } else {
          toast.error(data.message)
        }

      } else {

        const formData = new FormData()
        formData.append('name', name)
        formData.append('password', password)
        formData.append('email', email)
        formData.append('image', image)

        const { data } = await axios.post(
          backendUrl + '/api/company/register',
          formData
        )

        if (data.success) {
          setCompanyData(data.company)
          setCompanyToken(data.token)
          localStorage.setItem('companyToken', data.token)
          setShowRecruiterLogin(false)
          navigate('/dashboard')
        } else {
          toast.error(data.message)
        }

      }

    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  return (
    <div className="fixed inset-0 z-[1000] bg-black/40 backdrop-blur-sm flex items-center justify-center px-4">

      <form
        onSubmit={onSubmitHandler}
        className="relative bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl text-slate-600 animate-[fadeIn_.25s_ease]"
      >

        {/* CLOSE */}
        <img
          onClick={() => setShowRecruiterLogin(false)}
          className="absolute top-5 right-5 cursor-pointer w-4"
          src={assets.cross_icon}
          alt=""
        />

        <h2 className="text-2xl font-bold text-slate-800 text-center">
          Recruiter {state}
        </h2>

        <p className="text-center text-sm mt-1">
          Access your recruiter dashboard
        </p>

        {
          state === "Sign Up" && isTextDataSubmited
            ? (
              <div className="flex items-center gap-4 my-8">

                <label htmlFor="image" className="cursor-pointer">
                  <img
                    className="w-16 h-16 rounded-full object-cover border"
                    src={image ? URL.createObjectURL(image) : assets.upload_area}
                  />
                  <input
                    hidden
                    id="image"
                    type="file"
                    onChange={e => setImage(e.target.files[0])}
                  />
                </label>

                <p className="text-sm">
                  Upload company logo
                </p>

              </div>
            )
            : (
              <>
                {state !== 'Login' && (
                  <input
                    className="w-full border rounded-lg px-4 py-2 mt-5 outline-indigo-500"
                    type="text"
                    placeholder="Company Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                  />
                )}

                <input
                  className="w-full border rounded-lg px-4 py-2 mt-5 outline-indigo-500"
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />

                <input
                  className="w-full border rounded-lg px-4 py-2 mt-5 outline-indigo-500"
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </>
            )
        }

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg font-semibold mt-6 transition"
        >
          {
            state === 'Login'
              ? 'Login'
              : isTextDataSubmited
                ? 'Create Account'
                : 'Next'
          }
        </button>

        {
          state === 'Login'
            ? (
              <p className="text-center mt-6 text-sm">
                Don’t have an account?
                <span
                  onClick={() => setState("Sign Up")}
                  className="text-indigo-600 cursor-pointer font-medium ml-1"
                >
                  Sign Up
                </span>
              </p>
            )
            : (
              <p className="text-center mt-6 text-sm">
                Already have an account?
                <span
                  onClick={() => {
                    setState("Login")
                    setIsTextDataSubmited(false)
                  }}
                  className="text-indigo-600 cursor-pointer font-medium ml-1"
                >
                  Login
                </span>
              </p>
            )
        }

      </form>
    </div>
  )
}

export default RecruiterLogin