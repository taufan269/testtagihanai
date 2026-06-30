const { dbQuery, dbRun, dbGet, dbLastInsertId } = require('../config/database');

const Payment = {
  getAll() {
    return dbQuery(`
      SELECT p.*, c.name as customer_name, i.month as invoice_month
      FROM payments p
      LEFT JOIN customers c ON p.customer_id = c.id
      LEFT JOIN invoices i ON p.invoice_id = i.id
      ORDER BY p.created_at DESC
    `);
  },

  getByInvoice(invoiceId) {
    return dbQuery(`
      SELECT p.*, c.name as customer_name
      FROM payments p
      LEFT JOIN customers c ON p.customer_id = c.id
      WHERE p.invoice_id = ?
      ORDER BY p.created_at DESC
    `, [invoiceId]);
  },

  create(data) {
    dbRun(
      'INSERT INTO payments (invoice_id, customer_id, amount, payment_date, payment_method, notes) VALUES (?, ?, ?, ?, ?, ?)',
      [data.invoice_id, data.customer_id, data.amount, data.payment_date, data.payment_method || 'cash', data.notes || '']
    );
    return dbLastInsertId();
  },

  delete(id) {
    dbRun('DELETE FROM payments WHERE id = ?', [id]);
  },

  getTotalRevenue() {
    const row = dbGet('SELECT COALESCE(SUM(amount), 0) as total FROM payments');
    return row ? row.total : 0;
  }
};

module.exports = Payment;
