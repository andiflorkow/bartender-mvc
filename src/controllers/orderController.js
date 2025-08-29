const Order = require('../models/orderModel');

const STATUSES = ['Queued', 'Preparing', 'Ready', 'PickedUp'];

exports.queue = (req, res) => {
  const orders = Order.queueOpen();
  res.render('queue', { orders, STATUSES });
};

exports.update = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  if (!STATUSES.includes(status)) return res.status(400).send('Invalid status');
  Order.updateStatus(Number(id), status);
  res.redirect('/orders/queue');
};
