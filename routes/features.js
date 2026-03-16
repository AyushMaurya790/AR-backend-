const express = require('express');
const router = express.Router();
const Feature = require('../models/Feature');

// GET all active features
router.get('/', async (req, res) => {
  try {
    const features = await Feature.find({ isActive: true }).sort({ order: 1 });
    res.json({
      success: true,
      count: features.length,
      data: features
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching features',
      error: error.message
    });
  }
});

// GET single feature by ID
router.get('/:id', async (req, res) => {
  try {
    const feature = await Feature.findById(req.params.id);
    if (!feature) {
      return res.status(404).json({
        success: false,
        message: 'Feature not found'
      });
    }
    res.json({
      success: true,
      data: feature
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching feature',
      error: error.message
    });
  }
});

// POST create new feature
router.post('/', async (req, res) => {
  try {
    const feature = await Feature.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Feature created successfully',
      data: feature
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating feature',
      error: error.message
    });
  }
});

// PUT update feature
router.put('/:id', async (req, res) => {
  try {
    const feature = await Feature.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!feature) {
      return res.status(404).json({
        success: false,
        message: 'Feature not found'
      });
    }
    res.json({
      success: true,
      message: 'Feature updated successfully',
      data: feature
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating feature',
      error: error.message
    });
  }
});

// DELETE feature
router.delete('/:id', async (req, res) => {
  try {
    const feature = await Feature.findByIdAndDelete(req.params.id);
    if (!feature) {
      return res.status(404).json({
        success: false,
        message: 'Feature not found'
      });
    }
    res.json({
      success: true,
      message: 'Feature deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting feature',
      error: error.message
    });
  }
});

module.exports = router;
