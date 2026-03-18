import Company from "../models/Company.js";
import bcrypt from 'bcrypt'
import { v2 as cloudinary } from 'cloudinary'
import generateToken from "../utils/generateToken.js";
import Job from "../models/Job.js";
import JobApplication from "../models/JobApplication.js";


// Register Company
export const registerCompany = async (req, res) => {

    const { name, email, password } = req.body
    const imageFile = req.file;

    if (!name || !email || !password || !imageFile) {
        return res.json({ success: false, message: "Missing Details" })
    }

    try {

        const companyExists = await Company.findOne({ email })
        if (companyExists) {
            return res.json({ success: false, message: 'Company already registered' })
        }

        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(password, salt)

        const imageUpload = await cloudinary.uploader.upload(imageFile.path)

        const company = await Company.create({
            name,
            email,
            password: hashPassword,
            image: imageUpload.secure_url
        })

        res.json({
            success: true,
            company: {
                _id: company._id,
                name: company.name,
                email: company.email,
                image: company.image
            },
            token: generateToken(company._id)
        })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// Login Company
export const loginCompany = async (req, res) => {

    const { email, password } = req.body

    try {

        const company = await Company.findOne({ email })

        if (!company) {
            return res.json({ success: false, message: 'Company not found' })
        }

        const isMatch = await bcrypt.compare(password, company.password)

        if (!isMatch) {
            return res.json({ success: false, message: 'Invalid email or password' })
        }

        res.json({
            success: true,
            company: {
                _id: company._id,
                name: company.name,
                email: company.email,
                image: company.image
            },
            token: generateToken(company._id)
        })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// Get Company Data
export const getCompanyData = async (req, res) => {
    try {
        res.json({ success: true, company: req.company })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// ⭐⭐⭐ POST JOB (UPDATED FOR INTERNSHIP FEATURE)
export const postJob = async (req, res) => {

    try {

        const {
            title,
            description,
            location,
            salary,
            level,
            category,
            jobType,
            salaryType
        } = req.body

        const companyId = req.company._id

        const newJob = await Job.create({
            title,
            description,
            location,
            salary,
            level,
            category,
            jobType,
            salaryType,
            companyId,
            date: Date.now()
        })

        res.json({
            success: true,
            message: "Job Posted Successfully",
            job: newJob
        })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// Get Company Applicants
export const getCompanyJobApplicants = async (req, res) => {
    try {

        const companyId = req.company._id

        const applications = await JobApplication.find({ companyId })
            .populate('userId', 'name image resume')
            .populate('jobId', 'title location category level salary')
            .exec()

        res.json({ success: true, applications })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// Get Company Posted Jobs ⭐ FIXED BUG
export const getCompanyPostedJobs = async (req, res) => {
    try {

        const companyId = req.company._id

        const jobs = await Job.find({ companyId })

        const jobsData = await Promise.all(
            jobs.map(async (job) => {

                const applicants = await JobApplication.countDocuments({
                    jobId: job._id
                })

                return {
                    ...job.toObject(),
                    applicants
                }
            })
        )

        res.json({
            success: true,
            jobsData
        })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// Change Application Status
export const ChangeJobApplicationsStatus = async (req, res) => {
    try {

        const { id, status } = req.body

        await JobApplication.findByIdAndUpdate(id, { status })

        res.json({ success: true, message: 'Status Changed' })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// Change Job Visibility
export const changeVisiblity = async (req, res) => {
    try {

        const { id } = req.body
        const companyId = req.company._id

        const job = await Job.findById(id)

        if (job && job.companyId.toString() === companyId.toString()) {
            job.visible = !job.visible
            await job.save()
        }

        res.json({ success: true, job })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
};

// Delete Job from ManageJob

export const deleteJob = async (req, res) => {
  try {

    const { id } = req.body
    const companyId = req.company._id

    const job = await Job.findById(id)

    if (!job) {
      return res.json({ success: false, message: "Job not found" })
    }

    if (job.companyId.toString() !== companyId.toString()) {
      return res.json({ success: false, message: "Unauthorized" })
    }

    await Job.findByIdAndDelete(id)

    res.json({ success: true, message: "Job Deleted" })

  } catch (error) {
    res.json({ success: false, message: error.message })
  }
}