const express = require('express');
const router = express.Router();
const Payment = require('../models/payment');
const Invoice = require('../models/invoice');

router.get('/', (req, res) => {
  const payments = Payment.getAll();
  res.render('payments/list', { payments, title: 'Pembayaran' });
});

router.post('/add', (req, res) => {
  const data = req.body;
  const paymentId = Payment.create(data);
  Invoice.updateStatus(data.invoice_id, 'paid');
  res.redirect('/payments');
});

router.get('/delete/:id', (req, res) => {
  Payment.delete(req.params.id);
  res.redirect('/payments');
});

module.exports = router;
