const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
//step 1 mongodb
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());   // inbuild middleware 

// IMPORTANT for form-data
app.use(express.urlencoded({ extended: true }));


// Static images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));

app.get("/", (req, res) => {
  res.send("API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});