const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const mongoose = require('mongoose')
const taskRoutes = require('./Routes/task_routes')
const authRoutes = require('./Routes/user_route')

dotenv.config()

const app = express()

app.use(express.json())
app.use(cors())

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('db connected'))
.catch((err) => console.log(err))

// auth routes
app.use('/api/auth', authRoutes)
app.use('/api/tasks', taskRoutes)
app.get('/', (req , res) => {
    res.send('API Running')
})

const port = process.env.PORT || 5000

app.listen(port, () => {
    console.log(`Server running on port ${port}`)
})