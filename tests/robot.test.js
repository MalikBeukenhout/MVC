const { sequelize, Robot } = require('../models');

beforeAll(async () => {
    await sequelize.sync({ force: true }); // reset db voor test
});

afterAll(async () => {
    await sequelize.close();
});

test('Robot kan aangemaakt worden', async () => {
    const robot = await Robot.create({
        naam: 'TestBot',
        eigenaar: 'Alice',
        wapen: 'Laser',
        voortbeweging: 'Wielen'
    });

    expect(robot.id).toBeDefined();
    expect(robot.naam).toBe('TestBot');
    expect(robot.eigenaar).toBe('Alice');
    expect(robot.wapen).toBe('Laser');
    expect(robot.voortbeweging).toBe('Wielen');
});
