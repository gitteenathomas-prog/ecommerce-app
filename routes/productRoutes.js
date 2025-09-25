const router = require("express").Router();
const multer = require("multer");
const { protect } = require("../middlewares/authMiddleware");
const { createProduct, listProducts, getProduct } = require("../controllers/productController");

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

router.post("/", protect, upload.array("images", 5), createProduct);
router.get("/", listProducts);
router.get("/:id", getProduct);

module.exports = router;