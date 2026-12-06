
// Name: Mary Rose A. Purugganan
// Section: IV-BSIT C
// Activity: N5 - REST-style Courses API
// Learning reference: Traversy Media Node.js Crash Course
// Implementation guide: ChatGPT

const express = require("express");
const app = express();
const PORT = 8000;

app.use(express.json());

// Sample course records
let courses = [
    { id: 1, name: "Web Development", units: 3 },
    { id: 2, name: "Database Management", units: 3 },
    { id: 3, name: "Computer Networking", units: 3 }
];

let nextId = 4;

// GET - Display all courses
app.get("/api/courses", (req, res) => {
    res.status(200).json(courses);
});

// GET - Display a specific course
app.get("/api/courses/:id", (req, res) => {
    const id = Number(req.params.id);
    const course = courses.find(item => item.id === id);

    if (!course) {
        return res.status(404).json({
            message: "Course not found"
        });
    }

    res.status(200).json(course);
});

// POST - Add a new course
app.post("/api/courses", (req, res) => {
    const { name, units } = req.body || {};

    if (!name || !Number.isInteger(units) || units <= 0) {
        return res.status(400).json({
            message: "Valid course name and units are required"
        });
    }

    const newCourse = {
        id: nextId++,
        name: name,
        units: units
    };

    courses.push(newCourse);

    res.status(201).json(newCourse);
});

// PUT - Update an existing course
app.put("/api/courses/:id", (req, res) => {
    const id = Number(req.params.id);
    const course = courses.find(item => item.id === id);

    if (!course) {
        return res.status(404).json({
            message: "Course not found"
        });
    }

    const { name, units } = req.body || {};

    if (!name || !Number.isInteger(units) || units <= 0) {
        return res.status(400).json({
            message: "Valid course name and units are required"
        });
    }

    course.name = name;
    course.units = units;

    res.status(200).json(course);
});

// DELETE - Remove a course
app.delete("/api/courses/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = courses.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Course not found"
        });
    }

    courses.splice(index, 1);

    res.status(200).json({
        message: "Course deleted successfully"
    });
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Endpoint not found"
    });
});

// Handle invalid JSON
app.use((err, req, res, next) => {
    res.status(err.status || 500).json({
        message: "Invalid request"
    });
});

app.listen(PORT, () => {
    console.log(`Courses API running at http://localhost:${PORT}`);
});
