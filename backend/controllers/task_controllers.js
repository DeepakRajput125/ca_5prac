const Task = require('../models/task')



const createTask = async(req, res) => {

    try {

        const { title, status, priority } = req.body

        const task = await Task.create({
            title,
            status,
            priority,
            userId: req.user.id
        })

        res.status(201).json(task)

    } catch(err){

        res.status(500).json({
            message: err.message
        })
    }
}

let cache = {
    data : null,
    timestamp : null
}

const getTasks = async(req, res) => {

    try {

        const now = Date.now()

       if (cache.data && now-cache.timestamp < 6000){
        res.status(200).json(cache.data)
       }

       const tasks = await task.find({userId: req.user.id})

       cache.data = tasks
       cache.timestamp = now

       res.status(200).json(tasks)

    } catch(err){

        res.status(500).json({
            message: err.message
        })
    }
}




const updateTask = async(req, res) => {

    try {

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )

        res.status(200).json(task)

    } catch(err){

        res.status(500).json({
            message: err.message
        })
    }
}




const deleteTask = async(req, res) => {

    try {

        await Task.findByIdAndDelete(req.params.id)

        res.status(200).json({
            message: 'Task deleted'
        })

    } catch(err){

        res.status(500).json({
            message: err.message
        })
    }
}


module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask
}