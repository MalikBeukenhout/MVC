const express = require('express');
const router = express.Router();
const { Robot, WedstrijdRobot } = require('../models');

router.get('/', async (req, res) => {
    const robots = await Robot.findAll({ include: WedstrijdRobot });
    const stats = robots.map(r => ({
        naam: r.naam,
        wins: r.WedstrijdRobots.filter(wr => wr.score > 0).length,
        loses: r.WedstrijdRobots.filter(wr => wr.score === 0).length
    }));
    res.render('statistiek/index', { stats });
});

module.exports = router;
