const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

router.get('/queue', orderController.queue);
router.post('/:id/status', orderController.update);

module.exports = router;
