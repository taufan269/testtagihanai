const { dbQuery, dbRun, dbGet, dbLastInsertId } = require('../config/database');

const Package = {
  getAll() {
    return dbQuery('SELECT * FROM packages ORDER BY name');
  },

  getById(id) {
    return dbGet('SELECT * FROM packages WHERE id = ?', [id]);
  },

  create(data) {
    dbRun(
      'INSERT INTO packages (name, speed, price, description) VALUES (?, ?, ?, ?)',
      [data.name, data.speed, data.price, data.description || '']
    );
    return dbLastInsertId();
  },

  update(id, data) {
    dbRun(
      'UPDATE packages SET name = ?, speed = ?, price = ?, description = ? WHERE id = ?',
      [data.name, data.speed, data.price, data.description || '', id]
    );
  },

  delete(id) {
    dbRun('DELETE FROM packages WHERE id = ?', [id]);
  }
};

module.exports = Package;
