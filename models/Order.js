const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");

const Order = sequelize.define("Order", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  status: { type: DataTypes.STRING, defaultValue: "pending" },
  total: { type: DataTypes.FLOAT, defaultValue: 0 },
  UserId: { type: DataTypes.INTEGER, allowNull: false }, // store user who made the order
}, { timestamps: true });

User.hasMany(Order, { foreignKey: "UserId" });
Order.belongsTo(User, { foreignKey: "UserId" });

module.exports = Order;