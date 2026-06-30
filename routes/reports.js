const express = require('express');
const router = express.Router();
const Invoice = require('../models/invoice');
const Payment = require('../models/payment');
const Customer = require('../models/customer');

router.get('/', (req, res) => {
  const summary = Invoice.getSummary();
  const monthlyRevenue = Invoice.getMonthlyRevenue();
  const totalRevenue = Payment.getTotalRevenue();
  const customerStats = Customer.countByStatus();

  res.render('reports/index', {
    summary,
    monthlyRevenue,
    totalRevenue,
    customerStats,
    title: 'Laporan'
  });
});

module.exports = router;
