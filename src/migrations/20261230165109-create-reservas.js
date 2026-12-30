module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("reservas", {
      id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      usuario_id: {
        type: Sequelize.INTEGER,
        references: { model: "usuarios", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
        allowNull: false,
      },
      mesa_id: {
        type: Sequelize.INTEGER,
        references: { model: "mesas", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
        allowNull: false,
      },
      data_reserva: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      numero_pessoas: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      status: {
        type: Sequelize.ENUM("ativo", "cancelado"),
        allowNull: false,
        defaultValue: "ativo",
      },

      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("reservas");
  },
};
