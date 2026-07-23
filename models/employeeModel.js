const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
    employeeId: {
        type: String,
        required: [true, "Employee ID is required"],
        unique: true
    },
    fullName: {
        type: String,
        required: [true, "Full Name is required"],
        minlength: [3, "Name must contain at least 3 characters"]
    },
    department: {
        type: String,
        required: [true, "Department is required"]
    },
    designation: {
        type: String,
        required: [true, "Designation is required"]
    },
    salary: {
        type: Number,
        required: [true, "Salary is required"],
        min: [15000, "Salary must be at least ₹15000"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        match: [/^\S+@\S+\.\S+$/, "Enter a valid email address"]
    },
    phone: {
        type: String,
        required: [true, "Phone number is required"],
        match: [/^\d{10}$/, "Invalid phone number"]
    },
    joiningDate: {
        type: Date,
        required: [true, "Joining Date is required"]
    },
    status: {
        type: String,
        enum: {
            values: ["Active", "Inactive"],
            message: "Invalid employee status"
        },
        default: "Active"
    }
});

module.exports = mongoose.model("Employee", employeeSchema);