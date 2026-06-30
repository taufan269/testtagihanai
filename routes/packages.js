const express = require('express');
const router = express.Router();
const Package = require('../models/package');

router.get('/', (req, res) => {
  const packages = Package.getAll();
  res.render('packages/list', { packages, title: 'Paket Internet' });
});

router.get('/add', (req, res) => {
  res.render('packages/form', { pkg: null, title: 'Tambah Paket' });
});

router.post('/add', (req, res) => {
  Package.create(req.body);
  res.redirect('/packages');
});

router.get('/edit/:id', (req, res) => {
  const pkg = Package.getById(req.params.id);
  if (!pkg) return res.redirect('/packages');
  res.render('packages/form', { pkg, title: 'Edit Paket' });
});

router.post('/edit/:id', (req, res) => {
  Package.update(req.params.id, req.body);
  res.redirect('/packages');
});

router.get('/delete/:id', (req, res) => {
  Package.delete(req.params.id);
  res.redirect('/packages');
});

module.exports = router;
