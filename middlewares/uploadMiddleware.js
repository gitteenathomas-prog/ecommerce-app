const upload = multer({ storage, fileFilter });
const uploadMultiple = upload.array("images", 5);

module.exports = { uploadSingle: upload.single("image"), uploadMultiple };