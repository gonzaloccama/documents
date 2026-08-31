const User = require('../models').User;

module.exports = {
    async index(req, res) {
        try {
            const users = await User.findAll();
            console.log('Users:', users); // Mostrar los datos en la consola
            res.render('user/index', { users });
        } catch (error) {
            console.error('Error fetching users:', error);
            res.status(500).send('Internal Server Error');
        }
    }
};
