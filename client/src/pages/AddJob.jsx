// ⭐ FULL FILE
import { useContext, useEffect, useRef, useState } from 'react'
import Quill from 'quill'
import { JobCategories, JobLocations } from '../assets/assets';
import axios from 'axios';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';

const AddJob = () => {

  const [title, setTitle] = useState('')
  const [location, setLocation] = useState('Bangalore')
  const [category, setCategory] = useState('Programming')
  const [level, setLevel] = useState('Beginner level')
  const [salary, setSalary] = useState('')
  const [jobType, setJobType] = useState('Full Time')

  const editorRef = useRef(null)
  const quillRef = useRef(null)

  const { backendUrl, companyToken } = useContext(AppContext)

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    try {

      const description = quillRef.current.root.innerHTML

      const salaryType =
        jobType === "Internship" ? "Monthly" : "Yearly"

      const { data } = await axios.post(
        backendUrl + '/api/company/post-job',
        {
          title,
          description,
          location,
          salary,
          category,
          level,
          jobType,
          salaryType
        },
        { headers: { token: companyToken } }
      )

      if (data.success) {
        toast.success(data.message)
        setTitle('')
        setSalary('')
        quillRef.current.root.innerHTML = ""
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
  if (!quillRef.current && editorRef.current) {
    quillRef.current = new Quill(editorRef.current, {
      theme: 'snow',
      placeholder: "Write job description...",
      modules: {
        toolbar: [
          ['bold', 'italic', 'underline'],
          [{ list: 'ordered' }, { list: 'bullet' }],
          ['link']
        ]
      }
    })
  }
}, [])

  return (
    <div className='w-full min-h-screen bg-gray-50 py-10'>

      <form
        onSubmit={onSubmitHandler}
        className='max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-md border flex flex-col gap-6'
      >

        <h2 className='text-3xl font-bold text-gray-800'>
          Post Opportunity
        </h2>

        <input
          type="text"
          placeholder='Title'
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
          className='px-4 py-2 border rounded-lg'
        />

        <select
          value={jobType}
          onChange={e => setJobType(e.target.value)}
          className='px-4 py-2 border rounded-lg'
        >
          <option value="Full Time">Full Time Job</option>
          <option value="Internship">Internship</option>
        </select>

        <div ref={editorRef} className='border rounded-lg min-h-[180px]' />

        <div className='grid sm:grid-cols-3 gap-4'>

          <select onChange={e => setCategory(e.target.value)} className='border px-3 py-2 rounded'>
            {JobCategories.map((c, i) => <option key={i}>{c}</option>)}
          </select>

          <select onChange={e => setLocation(e.target.value)} className='border px-3 py-2 rounded'>
            {JobLocations.map((l, i) => <option key={i}>{l}</option>)}
          </select>

          <select onChange={e => setLevel(e.target.value)} className='border px-3 py-2 rounded'>
            <option>Beginner level</option>
            <option>Intermediate level</option>
            <option>Senior level</option>
          </select>

        </div>

        <input
          type="number"
          placeholder={jobType === "Internship" ? "Monthly Stipend" : "Yearly CTC"}
          value={salary}
          onChange={e => setSalary(e.target.value)}
          className='border px-4 py-2 rounded'
        />

        <button className='bg-blue-600 text-white py-3 rounded-xl'>
          Post
        </button>

      </form>

    </div>
  )
}

export default AddJob