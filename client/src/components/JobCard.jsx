import { useNavigate } from 'react-router-dom'

const JobCard = ({ job }) => {

  const navigate = useNavigate()

  return (
    <div className="
      group bg-white rounded-2xl border border-slate-200
      shadow-sm hover:shadow-xl hover:-translate-y-1
      transition duration-300 p-6 flex flex-col
    ">

      {/* header */}
      <div className="flex items-center justify-between">
        <img
          className="h-10 object-contain"
          src={job.companyId?.image}
          alt=""
        />

        <span className="text-xs font-semibold bg-sky-50 text-sky-700 px-3 py-1 rounded-full">
          {job.salary ? `₹${job.salary}/mo` : 'Salary'}
        </span>
      </div>

      {/* title */}
      <h3 className="mt-5 text-lg font-semibold text-slate-800 line-clamp-2">
        {job.title}
      </h3>

      {/* tags */}
      <div className="flex flex-wrap gap-2 mt-4 text-xs">
        <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full font-medium">
          {job.location}
        </span>

        <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-medium">
          {job.level}
        </span>

        {job.category && (
          <span className="bg-sky-50 text-sky-700 px-3 py-1 rounded-full font-medium">
            {job.category}
          </span>
        )}
      </div>

      {/* description */}
      <p
        className="text-slate-500 text-sm mt-4 line-clamp-3"
        dangerouslySetInnerHTML={{
          __html: job.description.slice(0, 150)
        }}
      ></p>

      {/* actions */}
      <div className="mt-auto pt-6 flex gap-3">

        <button
          onClick={() => {
            navigate(`/apply-job/${job._id}`)
            scrollTo(0, 0)
          }}
          className="
            flex-1 bg-indigo-600 hover:bg-indigo-700
            text-white py-2.5 rounded-lg font-semibold
            transition
          "
        >
          Apply
        </button>

        <button
          onClick={() => {
            navigate(`/apply-job/${job._id}`)
            scrollTo(0, 0)
          }}
          className="
            flex-1 border border-slate-300 hover:border-indigo-500
            hover:text-indigo-600 py-2.5 rounded-lg font-semibold
            transition
          "
        >
          Details
        </button>

      </div>

    </div>
  )
}

export default JobCard