import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import bodyParser from 'body-parser'
import dotenv from 'dotenv'

// Load environment variables
dotenv.config()

const app = express()
const port = process.env.PORT || 3000

// Middlewares
app.use(cors())
app.use(bodyParser.json())

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => {
    console.log('✅ Connected to MongoDB')
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err)
  })

// Schema
const jobSchema = new mongoose.Schema({
  title: String,
  skill: String,
  desc: String,
  ctc: String
})

// Model
const JOB = mongoose.model('Jobs', jobSchema)

// Routes
app.post('/register', async (req, res) => {
  try {
    const { title, skill, desc, ctc } = req.body

    const newJob = new JOB({
      title,
      skill,
      desc,
      ctc
    })

    await newJob.save()
    res.status(200).json({ message: 'Job added successfully' })
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' })
  }
})

app.get('/jobs', async (req, res) => {
  try {
    const jobs = await JOB.find()
    res.status(200).json(jobs)
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' })
  }
})

app.delete('/jobs/:id', async (req, res) => {
  try {
    const { id } = req.params
    await JOB.findByIdAndDelete(id)
    res.status(200).json({ message: 'Job deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: 'Error deleting job' })
  }
})

// Server
app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`)
})
