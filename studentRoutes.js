const express = require("express");
const router = express.Router();

const Student = require("../models/Student");
const auth = require("../middleware/authMiddleware");

// Test Route
router.get("/test", (req, res) => {
    res.send("Student API is working");
});


// GET ALL STUDENTS
router.get("/", auth, async (req, res) => {

    try {

        const students = await Student.find();

        res.json(students);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// ADD STUDENT
router.post("/", auth, async (req, res) => {

    try {

        const student = new Student({

            name: req.body.name,
            course: req.body.course,
            age: req.body.age

        });

        await student.save();

        res.json(student);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// UPDATE STUDENT
router.put("/:id", auth, async (req, res) => {

    try {

        const updatedStudent = await Student.findByIdAndUpdate(

            req.params.id,

            {
                name: req.body.name,
                course: req.body.course,
                age: req.body.age
            },

            { new: true }

        );

        res.json(updatedStudent);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// DELETE STUDENT
router.delete("/:id", auth, async (req, res) => {

    try {

        await Student.findByIdAndDelete(req.params.id);

        res.json({
            message: "Student deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;