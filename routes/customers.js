const express = require('express');
const router = express.Router();
const Customer = require('../models/customer');
const Package = require('../models/package');
const Invoice = require('../models/invoice');

router.get('/', (req, res) => {
  const customers = Customer.getAll();
  res.render('customers/list', { customers, title: 'Pelanggan' });
});

router.get('/add', (req, res) => {
  const packages = Package.getAll();
  res.render('customers/form', { customer: null, packages, title: 'Tambah Pelanggan' });
});

router.post('/add', (req, res) => {
  Customer.create(req.body);
  res.redirect('/customers');
});

router.get('/edit/:id', (req, res) => {
  const customer = Customer.getById(req.params.id);
  if (!customer) return res.redirect('/customers');
  const packages = Package.getAll();
  res.render('customers/form', { customer, packages, title: 'Edit Pelanggan' });
});

router.post('/edit/:id', (req, res) => {
  Customer.update(req.params.id, req.body);
  res.redirect('/customers');
});

router.get('/delete/:id', (req, res) => {
  Customer.delete(req.params.id);
  res.redirect('/customers');
});

router.get('/:id', (req, res) => {
  const customer = Customer.getById(req.params.id);
  if (!customer) return res.redirect('/customers');
  const invoices = Invoice.getByCustomer(req.params.id);
  res.render('customers/detail', { customer, invoices, title: customer.name });
});

module.exports = router;
