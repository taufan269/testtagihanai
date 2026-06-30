const { dbQuery, dbRun, dbGet, dbLastInsertId } = require('../config/database');

const Customer = {
  getAll() {
    return dbQuery(`
      SELECT c.*, p.name as package_name, p.price as package_price
      FROM customers c
      LEFT JOIN packages p ON c.package_id = p.id
      ORDER BY c.name
    `);
  },

  getById(id) {
    return dbGet(`
      SELECT c.*, p.name as package_name, p.price as package_price
      FROM customers c
      LEFT JOIN packages p ON c.package_id = p.id
      WHERE c.id = ?
    `, [id]);
  },

  create(data) {
    dbRun(
      `INSERT INTO customers (name, phone, address, package_id, status, registered_date)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [data.name, data.phone || '', data.address || '', data.package_id || null, data.status || 'active', data.registered_date || new Date().toISOString().split('T')[0]]
    );
    return dbLastInsertId();
  },

  update(id, data) {
    dbRun(
      `UPDATE customers SET name = ?, phone = ?, address = ?, package_id = ?, status = ? WHERE id = ?`,
      [data.name, data.phone || '', data.address || '', data.package_id || null, data.status || 'active', id]
    );
  },

  delete(id) {
    dbRun('DELETE FROM customers WHERE id = ?', [id]);
  },

  countByStatus() {
    return dbQuery(
      'SELECT status, COUNT(*) as count FROM customers GROUP BY status'
    );
  }
};

module.exports = Customer;
