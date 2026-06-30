const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const path = require('path');
const { initSchema } = require('./models/schema');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(expressLayouts);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', 'layout');

app.use('/', require('./routes/pages'));
app.use('/packages', require('./routes/packages'));
app.use('/customers', require('./routes/customers'));
app.use('/invoices', require('./routes/invoices'));
app.use('/payments', require('./routes/payments'));
app.use('/reports', require('./routes/reports'));

(async () => {
  await initSchema();
  app.listen(PORT, () => {
    console.log(`RTRWNwt Billing System running on http://localhost:${PORT}`);
  });
})();
