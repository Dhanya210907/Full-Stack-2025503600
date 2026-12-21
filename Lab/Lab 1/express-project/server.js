const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/StudentDB')
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    department: String,
    year: Number
});

// Student Model
const Student = mongoose.model('Student', studentSchema);

// Register Student API
app.post('/students', async (req, res) => {
    try {
        const student = new Student(req.body);

        await student.save();

        res.json({
            message: 'Student Registered Successfully'
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// Start Server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});