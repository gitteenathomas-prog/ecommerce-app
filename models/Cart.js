const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");
const Product = require("./Product");

const Cart = sequelize.define(
  "Cart",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    quantity: { type: DataTypes.INTEGER, defaultValue: 1 },
  },
  { timestamps: true }
);

User.hasMany(Cart, { foreignKey: "UserId" });
Cart.belongsTo(User, { foreignKey: "UserId" });

Product.hasMany(Cart, { foreignKey: "ProductId" });
Cart.belongsTo(Product, { foreignKey: "ProductId" });

module.exports = Cart;