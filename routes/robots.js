const express = require('express');
const router = express.Router();
const { Robot } = require('../models');

// Index
router.get('/', async (req, res) => {
    const robots = await Robot.findAll();
    res.render('robots/index', { robots });
});

// Create
router.get('/create', (req, res) => res.render('robots/create'));
router.post('/create', async (req, res) => {
    await Robot.create(req.body);
    res.redirect('/robots');
});

// Edit
router.get('/edit/:id', async (req, res) => {
    const robot = await Robot.findByPk(req.params.id);
    res.render('robots/edit', { robot });
});
router.post('/edit/:id', async (req, res) => {
    await Robot.update(req.body, { where: { id: req.params.id } });
    res.redirect('/robots');
});

// Delete
router.get('/delete/:id', async (req, res) => {
    await Robot.destroy({ where: { id: req.params.id } });
    res.redirect('/robots');
});

module.exports = router;
