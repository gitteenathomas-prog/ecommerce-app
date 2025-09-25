const router = require("express").Router();
const { protect } = require("../middlewares/authMiddleware");
const { addToCart, viewCart, updateCart, removeCart } = require("../controllers/cartController");

router.post("/", protect, addToCart);
router.get("/", protect, viewCart);
router.put("/:id", protect, updateCart);
router.delete("/:id", protect, removeCart);

module.exports = router;