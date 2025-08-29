const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');

router.get('/', menuController.menu);
router.post('/order', menuController.placeOrder);

module.exports = router;
