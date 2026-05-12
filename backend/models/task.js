const mongoose = require('mongoose')

const taskSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ['pending', 'completed'],
        default: 'pending'
    },

    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'medium'
    },

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }

})


// INDEXES (IMPORTANT FOR EXAM)
taskSchema.index({ userId: 1 })

taskSchema.index({ status: 1, priority: 1 })

module.exports = mongoose.model('Task', taskSchema)