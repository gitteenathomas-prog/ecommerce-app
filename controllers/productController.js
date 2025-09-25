const Product = require("../models/Product");
const slugify = require("slugify");
const { Op } = require("sequelize");

exports.createProduct = async (req, res) => {
    try {
        const { title, description, price, stock, barcode } = req.body;
        const images = req.files?.map(file => file.filename) || [];
        const slug = slugify(title, { lower: true });
        const product = await Product.create({ title, description, price, stock, barcode, slug, images });
        res.status(201).json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.listProducts = async (req, res) => {
    try {
        const { page = 1, search = "" } = req.query;
        const limit = 10;
        const offset = (page - 1) * limit;

        const { rows, count } = await Product.findAndCountAll({
            where: { title: { [Op.like]: `%${search}%` } },
            limit,
            offset
        });

        res.json({ total: count, page, products: rows });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getProduct = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};