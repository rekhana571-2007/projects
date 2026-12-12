// const express = require("express");
// const mongoose =require("mongoose");
// const cors =require("cors");
// require ("dotenv").config();
// const app = express();
// app.use(cors());
// app.use(express.json());

// //MongoDB connection
// mongoose.connect(process.env.MONGO_URI).then (()=>{
//     console.log("MongoDB connected successfully");
// })
// .catch((error)=>{
//     console.log("MongoDB Connected failed:",error.message);
// });

// //test api
// app.get ("/",(req,res)=>{
//     res.send("Backend Connected Successfully");
// });

// app.listen(process.env.PORT,()=>{
//     console.log("server running on port 5000");
// });
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const app = express();

app.use(cors());
app.use(express.json());

// student Routes
app.use("/api/students", require("./routes/studentRoutes"));

//Home Route
app.get("/", (req, res) => {
  res.send("Student CRUD Backend Running");
});

//start server after DB connection
const startServer = async () => {
  await connectDB();

  app.listen(process.env.PORT || 5000, () => {
    console.log("Server running on port 5000");
  });
};

startServer()


