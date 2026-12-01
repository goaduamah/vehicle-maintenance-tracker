
const express = require('express');
const router = express.Router();
const Maintenance = require('../models/Maintenance');


// Check if the user is logged in
function requireLogin(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }
    res.redirect('/auth/login');
}

// Get all maintenance records and display them on the dashboard
router.get('/', async (req, res) => {
    try {
        // Get the search and filter values from the page
        const search = req.query.search || '';
        const serviceType = req.query.serviceType || '';

        let filter = {};

        // Search records by description without matching letter case
        if (search) {
            filter.description = { $regex: search, $options: 'i' };
        }

        // Only show records that match the selected service type
        if (serviceType) {
            filter.serviceType = serviceType;
        }

        // Get matching records and show the newest ones first
        const records = await Maintenance.find(filter).sort({ date: -1 });

        // Get the total number of records and calculate the total money spent
        const totalRecords = await Maintenance.countDocuments();
        const totalSpent = await Maintenance.aggregate([
            { $group: { _id: null, total: { $sum: '$cost' } } }
        ]);

        // Send the records and dashboard totals to the EJS page
        res.render('maintenance/index', {
            records,
            totalRecords,
            totalSpent: totalSpent.length > 0 ? totalSpent[0].total : 0
        });

    } catch (error) {
        res.status(500).send('Error loading records');
    }
});

// Display the form for adding a new maintenance record
router.get('/new', requireLogin, (req, res) => {
    res.render('maintenance/new');
});

// Save a new maintenance record to MongoDB
router.post('/', requireLogin, async (req, res) => {
    try {
        await Maintenance.create(req.body);
        res.redirect('/maintenance');
    } catch (error) {
        res.status(400).send('Error adding record');
    }
});

// Find a record and display its information in the edit form
router.get('/:id/edit', requireLogin, async (req, res) => {
    try {
        const record = await Maintenance.findById(req.params.id);
        if (!record) return res.status(404).send('Record not found');

        res.render('maintenance/edit', { record });
    } catch (error) {
        res.status(404).send('Record not found');
    }
});

// Save the updated information for an existing record
router.post('/:id/edit', requireLogin, async (req, res) => {
    try {
        await Maintenance.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/maintenance');
    } catch (error) {
        res.status(400).send('Error updating record');
    }
});

// Delete a maintenance record from MongoDB
router.post('/:id/delete', requireLogin, async (req, res) => {
    try {
        await Maintenance.findByIdAndDelete(req.params.id);
        res.redirect('/maintenance');
    } catch (error) {
        res.status(400).send('Error deleting record');
    }
});

module.exports = router;
