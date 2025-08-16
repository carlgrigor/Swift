const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Delivery = sequelize.define('Delivery', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  userId: { type: DataTypes.UUID, allowNull: false },
  driverId: { type: DataTypes.UUID, allowNull: true },
  packageDetails: { type: DataTypes.STRING, allowNull: false },
  status: {
    type: DataTypes.ENUM('pending', 'accepted', 'in_progress', 'delivered', 'cancelled'),
    defaultValue: 'pending'
  },
});

module.exports = Delivery;
