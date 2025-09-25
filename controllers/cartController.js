const Cart = require("../models/Cart");
const Product = require("../models/Product");

exports.addToCart = async (req, res) => {
  try {
    const userId = req.user?.id;
    const items = req.body.items;

    if (!userId) {
      return res.status(401).json({ message: "User not found in request" });
    }

    if (!items || !Array.isArray(items) || !items.length) {
      return res.status(400).json({ message: "No products provided" });
    }

    const addedItems = [];

    for (let item of items) {
      const { productId, quantity } = item;

      if (!productId || !quantity) {
        console.warn("Skipping invalid item:", item);
        continue;
      }

      try {
        const existingCartItem = await Cart.findOne({
          where: { UserId: userId, ProductId: productId },
        });

        if (existingCartItem) {
          existingCartItem.quantity += quantity;
          await existingCartItem.save();
          console.log("Updated existing cart item:", existingCartItem.toJSON());
          addedItems.push(existingCartItem);
        } else {
          const newItem = await Cart.create({
            UserId: userId,
            ProductId: productId,
            quantity,
          });
          console.log("Inserted new cart item:", newItem.toJSON());
          addedItems.push(newItem);
        }
      } catch (err) {
        console.error("Error adding item to cart:", item, err.message);
      }
    }

    if (!addedItems.length) {
      return res.status(400).json({ message: "No valid items were added to the cart" });
    }

    res.json({ message: "Products added to cart", addedItems });
  } catch (err) {
    console.error("Server error in addToCart:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.viewCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const cartItems = await Cart.findAll({
      where: { UserId: userId },
      include: [{ model: Product }]
    });

    res.json({ cartItems });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateCart = async (req, res) => {
    const { quantity } = req.body;
    try {
        const cartItem = await Cart.findByPk(req.params.id);
        if (!cartItem) return res.status(404).json({ message: "Cart item not found" });
        cartItem.quantity = quantity;
        await cartItem.save();
        res.json(cartItem);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.removeCart = async (req, res) => {
    try {
        const cartItem = await Cart.findByPk(req.params.id);
        if (!cartItem) return res.status(404).json({ message: "Cart item not found" });
        await cartItem.destroy();
        res.json({ message: "Item removed from cart" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};