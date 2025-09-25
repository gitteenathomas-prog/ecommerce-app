const router = require("express").Router();
const { protect } = require("../middlewares/authMiddleware");
const { createOrder, getOrdersByUser } = require("../controllers/orderController");

router.post("/", protect, createOrder);
router.get("/listorders", protect, getOrdersByUser);

module.exports = router;