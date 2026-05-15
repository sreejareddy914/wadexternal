console.log("THIS IS WEEK10 FILE");
const express = require('express');
const app = express();

app.use(express.json());

let students = [];

// CREATE student
app.post('/students', (req, res) => {
    const data = req.body;

    // check if array or single object
    if (Array.isArray(data)) {

        // multiple students
        for (let student of data) {
            const { rollno, name, section, branch } = student;

            if (!rollno || !name || !section || !branch) {
                return res.status(400).json({ message: "Invalid student data" });
            }

            const exists = students.find(s => s.rollno == rollno);

            if (!exists) {
                students.push(student);
            }
        }

        return res.json({
            message: "Multiple students added",
            data: students
        });

    } else {

        // single student
        const { rollno, name, section, branch } = data;

        if (!rollno || !name || !section || !branch) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const exists = students.find(s => s.rollno == rollno);

        if (exists) {
            return res.status(400).json({ message: "Student already exists" });
        }

        students.push(data);

        return res.json({
            message: "Student added",
            data: data
        });
    }
});

// READ all students
app.get('/students', (req, res) => {
    res.json(students);
});

// READ single student
app.get('/students/:rollno', (req, res) => {
    const student = students.find(s => s.rollno == req.params.rollno);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
});

// UPDATE student
app.put('/students/:rollno', (req, res) => {
    const student = students.find(s => s.rollno == req.params.rollno);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    const { name, section, branch } = req.body;

    if (name) student.name = name;
    if (section) student.section = section;
    if (branch) student.branch = branch;

    res.json({
        message: "Student updated successfully",
        data: student
    });
});

// DELETE student
app.delete('/students/:rollno', (req, res) => {
    const index = students.findIndex(s => s.rollno == req.params.rollno);

    if (index === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    const deleted = students.splice(index, 1);

    res.json({
        message: "Student deleted successfully",
        data: deleted
    });
});

// START SERVER
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});