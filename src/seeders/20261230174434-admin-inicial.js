const bcrypt = require('bcrypt');

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.bulkInsert('usuarios', [
      {
        nome: 'Administrador',
        email: process.env.ADMIN_EMAIL,
        senha: await bcrypt.hash(process.env.ADMIN_PASSWORD, 10),
        role: 'administrador',
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('usuarios', {
      email: process.env.ADMIN_EMAIL,
    });
  },
};