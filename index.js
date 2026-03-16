const express = require("express");
const app = express();
const students = require("./model/student");
const teachers = require("./model/teacher");
const cors = require("cors");

const connection = require("./config/db"); // FIX: added `const`
connection();

app.use(express.json());
app.use(cors());

// checking server...
app.get("/test", (req, resp) => {
    resp.send("this is get method");
});

// get all students
app.get("/student", async (req, resp) => {
    try {
        const data = await students.find();
        resp.json(data);
    } catch (err) {
        console.log(err.message);
        resp.status(500).json({ msg: err.message });
    }
});

// add new student
app.post("/student", async (req, resp) => {
    try {
        const re = new students({
            teacherId: req.body.teacherId,
            name: req.body.name,
            email: req.body.email,
            CTname: req.body.CTname,
            class: req.body.class,
            mobile: req.body.mobile
        });
        await re.save();
        resp.json({ msg: "student saved" });
    } catch (err) {
        console.log(err.message);
        resp.status(500).json({ msg: err.message });
    }
});

// get single student
app.get("/student/:id", async (req, resp) => {
    try {
        const data = await students.findById(req.params.id);
        resp.json(data);
    } catch (err) {
        console.log(err.message);
        resp.status(500).json({ msg: err.message });
    }
});

// update student
app.put("/student/:id", async (req, resp) => {
    try {
        await students.findByIdAndUpdate(req.params.id, {
            teacherId: req.body.teacherId,
            name: req.body.name,
            email: req.body.email,
            CTname: req.body.CTname,
            class: req.body.class,
            mobile: req.body.mobile
        });
        resp.json({ msg: "record updated" });
    } catch (err) {
        console.log(err.message);
        resp.status(500).json({ msg: err.message });
    }
});

// delete student
app.delete("/student/:id", async (req, resp) => {
    try {
        await students.findByIdAndDelete(req.params.id);
        resp.json({ msg: "student record deleted" });
    } catch (err) {
        console.log(err.message);
        resp.status(500).json({ msg: err.message });
    }
});

// get all teachers — FIX: was missing `data` variable and returning wrong response
app.get("/teacher", async (req, resp) => {
    try {
        const data = await teachers.find(); // FIX: was `await teachers.find()` but result was ignored
        resp.json(data);                    // FIX: now returns actual teacher data
    } catch (err) {
        console.log(err.message);
        resp.status(500).json({ msg: err.message });
    }
});

// add teacher
app.post("/teacher", async (req, resp) => {
    try {
        const re = new teachers({
            name: req.body.name,
            email: req.body.email,
            gender: req.body.gender,
            mobile: req.body.mobile,
            address: req.body.address
        });
        await re.save();
        resp.json({ msg: "teacher saved" });
    } catch (err) {
        console.log(err.message);
        resp.status(500).send(err.message);
    }
});

// get single teacher
app.get("/teacher/:id", async (req, resp) => {
    try {
        const data = await teachers.findById(req.params.id);
        resp.json(data);
    } catch (err) {
        console.log(err.message);
        resp.status(500).json({ msg: err.message });
    }
});

// update teacher
app.put("/teacher/:id", async (req, resp) => {
    try {
        await teachers.findByIdAndUpdate(req.params.id, {
            name: req.body.name,
            email: req.body.email,
            gender: req.body.gender,
            mobile: req.body.mobile,
            address: req.body.address
        });
        resp.json({ msg: "teacher record updated" });
    } catch (err) {
        console.log(err.message);
        resp.status(500).json({ msg: err.message });
    }
});

// delete teacher
app.delete("/teacher/:id", async (req, resp) => {
    try {
        await teachers.findByIdAndDelete(req.params.id);
        resp.json({ msg: "teacher record deleted" });
    } catch (err) {
        console.log(err.message);
        resp.status(500).json({ msg: err.message });
    }
});

app.listen(5500, () => {
    console.log("Server running on port 5500");
});
