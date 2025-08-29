const db = require('../db');

exports.getAll = () =>
  db.prepare(`SELECT id, name, price, description FROM cocktails ORDER BY name`).all();

exports.getById = (id) =>
  db.prepare(`SELECT id, name, price, description FROM cocktails WHERE id = ?`).get(id);
