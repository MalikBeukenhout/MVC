const express = require('express');
const router = express.Router();
const { Wedstrijd, Robot, WedstrijdRobot } = require('../models');
const { Op } = require('sequelize');

// Index
router.get('/', async (req, res) => {
    const wedstrijden = await Wedstrijd.findAll({ include: Robot });
    res.render('wedstrijden/index', { wedstrijden });
});

// Create
router.get('/create', async (req, res) => {
    const robots = await Robot.findAll();
    res.render('wedstrijden/create', { robots });
});

router.post('/create', async (req, res) => {
    const { datumtijd, robotIds } = req.body;
    const wedstrijd = await Wedstrijd.create({ datumtijd });
    if (robotIds) {
        for (const rid of Array.isArray(robotIds) ? robotIds : [robotIds]) {
            await WedstrijdRobot.create({ WedstrijdId: wedstrijd.id, RobotId: rid });
        }
    }
    res.redirect('/wedstrijden');
});

// Scores
router.get('/:id/scores', async (req, res) => {
    const wedstrijd = await Wedstrijd.findByPk(req.params.id, { include: Robot });
    const wrs = await WedstrijdRobot.findAll({ where: { WedstrijdId: req.params.id }, include: Robot });
    res.render('wedstrijden/scores', { wedstrijd, wrs });
});

router.post('/:id/scores', async (req, res) => {
    const { scores, knockOuts } = req.body;
    for (const wrId in scores) {
        const wr = await WedstrijdRobot.findByPk(wrId);
        if (wr) {
            wr.score = parseInt(scores[wrId]);
            wr.knockOut = knockOuts && knockOuts[wrId] === 'on';
            await wr.save();
        }
    }
    res.redirect('/wedstrijden');
});

module.exports = router;
