module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("tokens_revogados", {
      id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      token: { type: Sequelize.STRING(500), allowNull: false, unique: true },
      expira_em: { type: Sequelize.DATE, allowNull: false },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("tokens_revogados");
  },
};