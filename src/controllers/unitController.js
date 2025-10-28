const Unit = require('../models/Unit');

// @desc    Get all units
// @route   GET /api/units
// @access  Public
const getUnits = async (req, res) => {
  try {
    const units = await Unit.find({}).sort({ createdAt: -1 });
    res.json({
      success: true,
      count: units.length,
      data: units
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Get single unit
// @route   GET /api/units/:id
// @access  Public
const getUnit = async (req, res) => {
  try {
    const unit = await Unit.findById(req.params.id);

    if (!unit) {
      return res.status(404).json({
        success: false,
        message: 'Unit not found'
      });
    }

    res.json({
      success: true,
      data: unit
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Create new unit
// @route   POST /api/units
// @access  Public
const createUnit = async (req, res) => {
  try {
    const { name, abbreviation, description } = req.body;

    // Check if unit already exists (by name or abbreviation)
    const existingUnit = await Unit.findOne({
      $or: [
        { name },
        { abbreviation }
      ]
    });

    if (existingUnit) {
      return res.status(400).json({
        success: false,
        message: 'Unit with this name or abbreviation already exists'
      });
    }

    const unit = await Unit.create({
      name,
      abbreviation,
      description
    });

    res.status(201).json({
      success: true,
      data: unit
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: 'Validation Error',
        error: messages
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Update unit
// @route   PUT /api/units/:id
// @access  Public
const updateUnit = async (req, res) => {
  try {
    const { name, abbreviation, description } = req.body;

    const unit = await Unit.findById(req.params.id);

    if (!unit) {
      return res.status(404).json({
        success: false,
        message: 'Unit not found'
      });
    }

    // Check if name is being changed and if it already exists
    if (name && name !== unit.name) {
      const existingUnit = await Unit.findOne({ name });
      if (existingUnit) {
        return res.status(400).json({
          success: false,
          message: 'Unit with this name already exists'
        });
      }
    }

    // Check if abbreviation is being changed and if it already exists
    if (abbreviation && abbreviation !== unit.abbreviation) {
      const existingUnit = await Unit.findOne({ abbreviation });
      if (existingUnit) {
        return res.status(400).json({
          success: false,
          message: 'Unit with this abbreviation already exists'
        });
      }
    }

    unit.name = name || unit.name;
    unit.abbreviation = abbreviation || unit.abbreviation;
    unit.description = description !== undefined ? description : unit.description;

    const updatedUnit = await unit.save();

    res.json({
      success: true,
      data: updatedUnit
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: 'Validation Error',
        error: messages
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Delete unit
// @route   DELETE /api/units/:id
// @access  Public
const deleteUnit = async (req, res) => {
  try {
    const unit = await Unit.findById(req.params.id);

    if (!unit) {
      return res.status(404).json({
        success: false,
        message: 'Unit not found'
      });
    }

    await unit.deleteOne();

    res.json({
      success: true,
      message: 'Unit deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

module.exports = {
  getUnits,
  getUnit,
  createUnit,
  updateUnit,
  deleteUnit
};
