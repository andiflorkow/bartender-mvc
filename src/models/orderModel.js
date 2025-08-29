const db = require('../db');

exports.create = ({ cocktailId, customerName, notes }) =>
  db.prepare(`
    INSERT INTO orders (cocktailId, customerName, notes, status)
    VALUES (?, ?, ?, 'Queued')
  `).run(cocktailId, customerName.trim(), (notes || '').trim());

exports.queueOpen = () =>
  db.prepare(`
    SELECT o.id, o.customerName, o.notes, o.status, o.createdAt,
           c.name AS cocktailName, c.price
    FROM orders o
    JOIN cocktails c ON c.id = o.cocktailId
    WHERE o.status IN ('Queued','Preparing')
    ORDER BY o.createdAt ASC
  `).all();

exports.updateStatus = (id, status) =>
  db.prepare(`UPDATE orders SET status = ? WHERE id = ?`).run(status, id);
