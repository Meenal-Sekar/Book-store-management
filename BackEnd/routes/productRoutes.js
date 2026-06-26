const router = require("express").Router();
const multer = require("multer");

const {
  createProduct,
  getProducts,
} = require("../controllers/productController");   //(model+controller)

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// MULTER CONFIG 
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// PUBLIC  (Admin+user)
router.get("/", getProducts);

// ADMIN ONLY
router.post(
  "/",
  auth,
  role("admin"),
  upload.single("image"),
  createProduct
);

module.exports = router;