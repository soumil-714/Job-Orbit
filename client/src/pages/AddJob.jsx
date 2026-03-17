import { useContext, useEffect, useRef, useState } from 'react'
import Quill from 'quill'
import { JobCategories, JobLocations } from '../assets/assets';
import axios from 'axios';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';

const AddJob = () => {

    const [title, setTitle] = useState('');
    const [location, setLocation] = useState('Bangalore');
    const [category, setCategory] = useState('Programming');
    const [level, setLevel] = useState('Beginner level');
    const [salary, setSalary] = useState(0);

    const editorRef = useRef(null)
    const quillRef = useRef(null)

    const { backendUrl, companyToken } = useContext(AppContext)

    const onSubmitHandler = async (e) => {
        e.preventDefault()

        try {

            const description = quillRef.current.root.innerHTML

            const { data } = await axios.post(backendUrl + '/api/company/post-job',
                { title, description, location, salary, category, level },
                { headers: { token: companyToken } }
            )

            if (data.success) {
                toast.success(data.message)
                setTitle('')
                setSalary(0)
                quillRef.current.root.innerHTML = ""
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }


    }


    useEffect(() => {
        // Initiate Qill only once
        if (!quillRef.current && editorRef.current) {
            quillRef.current = new Quill(editorRef.current, {
                theme: 'snow',
            })
        }
    }, [])

    return (
  <div className='w-full min-h-screen bg-gray-50 py-10'>
    
    <form
      onSubmit={onSubmitHandler}
      className='max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-md border flex flex-col gap-6'
    >

      <h2 className='text-3xl font-bold text-gray-800 mb-2'>
        Post a New Job
      </h2>

      {/* Job Title */}
      <div>
        <label className='block mb-2 font-medium text-gray-700'>
          Job Title
        </label>
        <input
          type="text"
          placeholder='e.g. Frontend Developer'
          onChange={e => setTitle(e.target.value)}
          value={title}
          required
          className='w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition'
        />
      </div>

      {/* Job Description */}
      <div>
        <label className='block mb-2 font-medium text-gray-700'>
          Job Description
        </label>
        <div
          ref={editorRef}
          className='bg-white border rounded-lg min-h-[180px] p-2'
        ></div>
      </div>

      {/* Select Row */}
      <div className='grid grid-cols-1 sm:grid-cols-3 gap-5'>

        <div>
          <label className='block mb-2 font-medium text-gray-700'>
            Category
          </label>
          <select
            className='w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500'
            onChange={e => setCategory(e.target.value)}
          >
            {JobCategories.map((category, index) => (
              <option key={index} value={category}>{category}</option>
            ))}
          </select>
        </div>

        <div>
          <label className='block mb-2 font-medium text-gray-700'>
            Location
          </label>
          <select
            className='w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500'
            onChange={e => setLocation(e.target.value)}
          >
            {JobLocations.map((location, index) => (
              <option key={index} value={location}>{location}</option>
            ))}
          </select>
        </div>

        <div>
          <label className='block mb-2 font-medium text-gray-700'>
            Experience Level
          </label>
          <select
            className='w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500'
            onChange={e => setLevel(e.target.value)}
          >
            <option value="Beginner level">Beginner</option>
            <option value="Intermediate level">Intermediate</option>
            <option value="Senior level">Senior</option>
          </select>
        </div>

      </div>

      {/* Salary */}
      <div>
        <label className='block mb-2 font-medium text-gray-700'>
          Salary (Monthly)
        </label>
        <input
          min={0}
          type="number"
          placeholder='e.g. 25000'
          onChange={e => setSalary(e.target.value)}
          className='w-full sm:w-40 px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500'
        />
      </div>

      {/* Submit */}
      <button
        className='mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl shadow transition'
      >
        Post Job
      </button>

    </form>

  </div>
)
}

export default AddJob