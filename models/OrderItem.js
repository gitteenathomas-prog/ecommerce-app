const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Order = require("./Order");
const Product = require("./Product");

const OrderItem = sequelize.define("OrderItem", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
  price: { type: DataTypes.FLOAT, allowNull: false }, // price at the time of order
}, { timestamps: true });

Order.hasMany(OrderItem, { foreignKey: "OrderId" });
OrderItem.belongsTo(Order, { foreignKey: "OrderId" });

Product.hasMany(OrderItem, { foreignKey: "ProductId" });
OrderItem.belongsTo(Product, { foreignKey: "ProductId" });

module.exports = OrderItem;