const Cocktail = require('../models/cocktailModel');
const Order = require('../models/orderModel');

exports.index = (req, res) => {
  res.render('index');
};

exports.menu = (req, res) => {
  const cocktails = Cocktail.getAll();
  res.render('menu', { cocktails, error: null });
};

exports.placeOrder = (req, res) => {
  const { cocktailId, customerName, notes } = req.body;
  if (!cocktailId || !customerName || customerName.trim().length === 0) {
    const cocktails = Cocktail.getAll();
    return res.status(400).render('menu', { cocktails, error: 'Please enter your name and select a drink.' });
  }
  Order.create({ cocktailId: Number(cocktailId), customerName, notes });
  res.render('order_success', { customerName });
};
