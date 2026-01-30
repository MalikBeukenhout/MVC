const { Sequelize, DataTypes } = require('sequelize');
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: 'brawlbots.db'
});

// Robot
const Robot = sequelize.define('Robot', {
    naam: { type: DataTypes.STRING, allowNull: false },
    eigenaar: { type: DataTypes.STRING },
    wapen: { type: DataTypes.STRING },
    voortbeweging: { type: DataTypes.STRING }
});

// Wedstrijd
const Wedstrijd = sequelize.define('Wedstrijd', {
    datumtijd: { type: DataTypes.DATE, allowNull: false }
});

// Many-to-Many met extra velden
const WedstrijdRobot = sequelize.define('WedstrijdRobot', {
    score: { type: DataTypes.INTEGER, defaultValue: 0 },
    knockOut: { type: DataTypes.BOOLEAN, defaultValue: false }
});

Robot.belongsToMany(Wedstrijd, { through: WedstrijdRobot });
Wedstrijd.belongsToMany(Robot, { through: WedstrijdRobot });

module.exports = { sequelize, Robot, Wedstrijd, WedstrijdRobot };
