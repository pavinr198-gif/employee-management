const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./connection");

dotenv.config();

const app = express();
connectDB();
app.use(express.json());
const employeeRoutes = require("./routes/employeeRoutes");
app.use("/api/employees", employeeRoutes);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on Port ${PORT}`);
});