const express = require('express');
const router = express.Router();
const Invoice = require('../models/invoice');
const Customer = require('../models/customer');

router.get('/', (req, res) => {
  const invoices = Invoice.getAll();
  const summary = Invoice.getSummary();
  res.render('invoices/list', { invoices, summary, title: 'Tagihan' });
});

router.get('/generate', (req, res) => {
  const customers = Customer.getAll();
  const now = new Date();
  const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const selectedCustomerId = req.query.customer_id || '';
  res.render('invoices/generate', { customers, month, selectedCustomerId, title: 'Generate Tagihan' });
});

router.post('/generate', (req, res) => {
  const { customer_id, month, amount, due_date } = req.body;
  Invoice.create({ customer_id, month, amount, due_date });
  res.redirect('/invoices');
});

router.get('/view/:id', (req, res) => {
  const invoice = Invoice.getById(req.params.id);
  if (!invoice) return res.redirect('/invoices');
  res.render('invoices/detail', { invoice, title: `Tagihan #${invoice.id}` });
});

router.get('/pay/:id', (req, res) => {
  const invoice = Invoice.getById(req.params.id);
  if (!invoice) return res.redirect('/invoices');
  res.render('payments/form', {
    invoice,
    title: 'Bayar Tagihan',
    payment: { invoice_id: invoice.id, customer_id: invoice.customer_id, amount: invoice.amount, payment_date: new Date().toISOString().split('T')[0], payment_method: 'cash', notes: '' }
  });
});

router.get('/delete/:id', (req, res) => {
  Invoice.delete(req.params.id);
  res.redirect('/invoices');
});

module.exports = router;
