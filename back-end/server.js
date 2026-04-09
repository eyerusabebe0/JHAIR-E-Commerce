
const express=require("express");
const cors=require("cors");

const connectDB = require("./config/db");
const productRoute=require("./routes/productRoute");
const authRoute=require("./routes/authRoute");
const adminRoute = require("./routes/adminRoute");
require("dotenv").config();
console.log('MONGODB_URI from env:', process.env.MONGODB_URI);

const app=express();
app.use(express.json());
app.use(cors());

connectDB();

app.use("/api/products",productRoute);
app.use("/api/auth",authRoute);
app.use("/api/admin",adminRoute);

app.listen(5000,()=>{
  console.log("Server is running on port 5000");
})