const Stock = require('../models/Stock');

// @desc    Get all stock items
// @route   GET /api/stock
// @access  Public
const getStock = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', category = '', supplier = '' } = req.query;

    // Build search query
    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { barcode: { $regex: search, $options: 'i' } }
      ];
    }

    if (category) {
      query.category = category;
    }

    if (supplier) {
      query.supplier = supplier;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const stock = await Stock.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Stock.countDocuments(query);

    res.json({
      success: true,
      data: stock,
      pagination: {
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        total,
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Get single stock item
// @route   GET /api/stock/:id
// @access  Public
const getStockItem = async (req, res) => {
  try {
    const stock = await Stock.findById(req.params.id);

    if (!stock) {
      return res.status(404).json({
        success: false,
        message: 'Stock item not found'
      });
    }

    res.json({
      success: true,
      data: stock
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Create new stock item
// @route   POST /api/stock
// @access  Public
const createStock = async (req, res) => {
  try {
    const { name, barcode, category, supplier, rate, sellPrice, quantity, unit, minStock } = req.body;

    // Check if barcode already exists
    const existingStock = await Stock.findOne({ barcode });
    if (existingStock) {
      return res.status(400).json({
        success: false,
        message: 'Stock item with this barcode already exists'
      });
    }

    const stock = await Stock.create({
      name,
      barcode,
      category,
      supplier,
      rate,
      sellPrice,
      quantity,
      unit,
      minStock
    });

    res.status(201).json({
      success: true,
      data: stock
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

// @desc    Update stock item
// @route   PUT /api/stock/:id
// @access  Public
const updateStock = async (req, res) => {
  try {
    const { name, barcode, category, supplier, rate, sellPrice, quantity, unit, minStock } = req.body;

    const stock = await Stock.findById(req.params.id);

    if (!stock) {
      return res.status(404).json({
        success: false,
        message: 'Stock item not found'
      });
    }

    // Check if barcode is being changed and if it already exists
    if (barcode && barcode !== stock.barcode) {
      const existingStock = await Stock.findOne({ barcode });
      if (existingStock) {
        return res.status(400).json({
          success: false,
          message: 'Stock item with this barcode already exists'
        });
      }
    }

    stock.name = name || stock.name;
    stock.barcode = barcode || stock.barcode;
    stock.category = category || stock.category;
    stock.supplier = supplier || stock.supplier;
    stock.rate = rate !== undefined ? rate : stock.rate;
    stock.sellPrice = sellPrice !== undefined ? sellPrice : stock.sellPrice;
    stock.quantity = quantity !== undefined ? quantity : stock.quantity;
    stock.unit = unit || stock.unit;
    stock.minStock = minStock !== undefined ? minStock : stock.minStock;

    const updatedStock = await stock.save();

    res.json({
      success: true,
      data: updatedStock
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

// @desc    Delete stock item
// @route   DELETE /api/stock/:id
// @access  Public
const deleteStock = async (req, res) => {
  try {
    const stock = await Stock.findById(req.params.id);

    if (!stock) {
      return res.status(404).json({
        success: false,
        message: 'Stock item not found'
      });
    }

    await stock.deleteOne();

    res.json({
      success: true,
      message: 'Stock item deleted successfully'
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
  getStock,
  getStockItem,
  createStock,
  updateStock,
  deleteStock
};
