const express = require("express");
const router = express.Router();

const Employee = require("../models/employeeModel");

router.post("/", async (req, res) => {
    try {

        const employeeIdExists = await Employee.findOne({
            employeeId: req.body.employeeId
        });

        if (employeeIdExists) {
            return res.status(400).json({
                message: "Employee ID already exists"
            });
        }

        const emailExists = await Employee.findOne({
            email: req.body.email
        });

        if (emailExists) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const employee = new Employee(req.body);

        await employee.save();

        res.status(201).json({
            message: "Employee added successfully",
            employee
        });

    }catch (error) {

    if (error.code === 11000) {
        if (error.keyPattern.employeeId) {
            return res.status(400).json({
                message: "Employee ID already exists"
            });
        }

        if (error.keyPattern.email) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }
    }

    if (error.name === "ValidationError") {
        const errors = Object.values(error.errors).map(err => err.message);

        return res.status(400).json({
            message: errors
        });
    }

    res.status(500).json({
        message: error.message
    });
}
});

router.get("/", async (req, res) => {
    try {
        const employees = await Employee.find();

        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET Employee by Employee ID
router.get("/:employeeId", async (req, res) => {
    try {
        const employee = await Employee.findOne({
            employeeId: req.params.employeeId
        });

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json(employee);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// PUT - Update Employee
router.put("/:employeeId", async (req, res) => {
    try {
        const employee = await Employee.findOneAndUpdate(
            { employeeId: req.params.employeeId },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json({
            message: "Employee updated successfully",
            employee: employee
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


router.delete("/:employeeId", async (req, res) => {
    try {
        const employee = await Employee.findOneAndDelete({
            employeeId: req.params.employeeId
        });

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json({
            message: "Employee deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
module.exports = router;