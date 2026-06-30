const { dbQuery, dbRun, dbGet, dbLastInsertId } = require('../config/database');

const Invoice = {
  getAll() {
    return dbQuery(`
      SELECT i.*, c.name as customer_name
      FROM invoices i
      LEFT JOIN customers c ON i.customer_id = c.id
      ORDER BY i.created_at DESC
    `);
  },

  getByCustomer(customerId) {
    return dbQuery(`
      SELECT i.*, c.name as customer_name
      FROM invoices i
      LEFT JOIN customers c ON i.customer_id = c.id
      WHERE i.customer_id = ?
      ORDER BY i.month DESC
    `, [customerId]);
  },

  getById(id) {
    return dbGet(`
      SELECT i.*, c.name as customer_name, c.address, c.phone,
             p.name as package_name, p.speed, p.price as package_price
      FROM invoices i
      LEFT JOIN customers c ON i.customer_id = c.id
      LEFT JOIN packages p ON c.package_id = p.id
      WHERE i.id = ?
    `, [id]);
  },

  create(data) {
    dbRun(
      'INSERT INTO invoices (customer_id, month, amount, due_date, status) VALUES (?, ?, ?, ?, ?)',
      [data.customer_id, data.month, data.amount, data.due_date, data.status || 'unpaid']
    );
    return dbLastInsertId();
  },

  updateStatus(id, status) {
    dbRun('UPDATE invoices SET status = ? WHERE id = ?', [status, id]);
  },

  delete(id) {
    dbRun('DELETE FROM invoices WHERE id = ?', [id]);
  },

  getUnpaidByCustomer(customerId) {
    return dbQuery(
      'SELECT * FROM invoices WHERE customer_id = ? AND status = "unpaid" ORDER BY month',
      [customerId]
    );
  },

  getMonthlyRevenue() {
    return dbQuery(`
      SELECT strftime('%Y-%m', payment_date) as month, SUM(amount) as total
      FROM payments
      GROUP BY month
      ORDER BY month DESC LIMIT 12
    `);
  },

  getSummary() {
    const paid = dbGet('SELECT COUNT(*) as count, COALESCE(SUM(amount), 0) as total FROM invoices WHERE status = "paid"');
    const unpaid = dbGet('SELECT COUNT(*) as count, COALESCE(SUM(amount), 0) as total FROM invoices WHERE status = "unpaid"');
    const overdue = dbGet('SELECT COUNT(*) as count, COALESCE(SUM(amount), 0) as total FROM invoices WHERE status = "overdue"');
    return { paid, unpaid, overdue };
  }
};

module.exports = Invoice;
