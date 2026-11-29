
// Import mongoose to work with MongoDB
const mongoose = require('mongoose');

// Define the information saved for each maintenance record
const maintenanceSchema = new mongoose.Schema({
    serviceType: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    mileage: {
        type: Number,
        required: true
    },
    cost: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true
    }
});

// Create and export the Maintenance model
module.exports = mongoose.model('Maintenance', maintenanceSchema);
