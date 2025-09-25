const sequelize = require("../config/db");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const Order = require("../models/Order");
const OrderItem = require("../models/OrderItem");

exports.createOrder = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const cartItems = await Cart.findAll({
      where: { UserId: req.user.id },
      include: Product,
      transaction: t,
    });

    if (!cartItems.length) {
      await t.rollback();
      return res.status(400).json({ message: "Cart is empty" });
    }

    let total = 0;

    const order = await Order.create(
      { UserId: req.user.id, total: 0, status: "confirmed" },
      { transaction: t }
    );

    for (const item of cartItems) {
      if (item.quantity > item.Product.stock) {
        await t.rollback();
        return res.status(400).json({ message: `Not enough stock for ${item.Product.title}` });
      }

      total += item.quantity * item.Product.price;

      await OrderItem.create(
        {
          OrderId: order.id,
          ProductId: item.Product.id,
          quantity: item.quantity,
          price: item.Product.price,
        },
        { transaction: t }
      );

      item.Product.stock -= item.quantity;
      await item.Product.save({ transaction: t });
    }

    order.total = total;
    await order.save({ transaction: t });

    await Cart.destroy({ where: { UserId: req.user.id }, transaction: t });
    await t.commit();

    res.status(201).json(order);
  } catch (err) {
    await t.rollback();
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

exports.getOrdersByUser = async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { UserId: req.user.id },
      include: [
        {
          model: OrderItem,
          include: [Product],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};