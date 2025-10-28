const express = require('express');
const router = express.Router();
const {
  getStock,
  getStockItem,
  createStock,
  updateStock,
  deleteStock
} = require('../controllers/stockController');

// Routes
router.route('/')
  .get(getStock)
  .post(createStock);

router.route('/:id')
  .get(getStockItem)
  .put(updateStock)
  .delete(deleteStock);

module.exports = router;
