const express = require('express');
const router = express.Router();
const {
  getProperties, getProperty, createProperty,
  updateProperty, deleteProperty, getMyProperties
} = require('../controllers/propertyController');
const { protect } = require('../middleware/auth');

router.get('/', getProperties);
router.get('/my', protect, getMyProperties);
router.get('/:id', getProperty);
router.post('/', protect, createProperty);
router.put('/:id', protect, updateProperty);
router.delete('/:id', protect, deleteProperty);

module.exports = router;
