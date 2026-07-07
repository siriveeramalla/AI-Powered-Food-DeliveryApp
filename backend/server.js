const app = require("./app");

const connectDB = require("./config/database");
const dotenv = require("dotenv");
const cloudinary = require("cloudinary");

// Load environment variables
dotenv.config({ path: "./config/config.env" });

// Configure Cloudinary
cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Connect Database
connectDB();

app.listen(process.env.PORT, () => {
  console.log(`Server started on Port: ${process.env.PORT}`);
});