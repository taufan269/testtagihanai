const express = require('express');
const router = express.Router();
const Customer = require('../models/customer');
const Invoice = require('../models/invoice');
const Payment = require('../models/payment');

router.get('/', (req, res) => {
  const customers = Customer.getAll();
  const summary = Invoice.getSummary();
  const totalRevenue = Payment.getTotalRevenue();
  const activeCustomers = customers.filter(c => c.status === 'active').length;

  res.render('index', {
    customers,
    summary,
    totalRevenue,
    activeCustomers,
    title: 'Dashboard'
  });
});

module.exports = router;
