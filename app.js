const express = require('express');
const bodyParser = require('body-parser');
const { sequelize } = require('./models');
const robotRoutes = require('./routes/robots');
const wedstrijdRoutes = require('./routes/wedstrijden');
const statistiekRoutes = require('./routes/statistiek');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(express.static('public'));

// Routes
app.use('/robots', robotRoutes);
app.use('/wedstrijden', wedstrijdRoutes);
app.use('/statistiek', statistiekRoutes);

// Redirect home to robots
app.get('/', (req, res) => res.redirect('/robots'));

// DB sync en server start
sequelize.sync().then(() => {
    app.listen(3000, () => console.log('Server running: http://localhost:3000'));
});
