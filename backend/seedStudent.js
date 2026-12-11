const mongoose = require("mongoose");
require("dotenv").config();

const Student = require("./models/Student");

const students = [
    {
        name: "Padmini",
        email: "padmini@gmail.com",
        department: "CSE",
        year: 3,
        phone: "9876543210"
    },
    {
        name: "Rahul",
        email: "rahul@gmail.com",
        department: "ECE",
        year: 2,
        phone: "9876543211"
    },
    {
        name: "Sneha",
        email: "sneha@gmail.com",
        department: "CSE",
        year: 4,
        phone: "9876543212"
    },
    {
        name: "Arjun",
        email: "arjun@gmail.com",
        department: "IT",
        year: 1,
        phone: "9876543213"
    },
    {
        name: "Priya",
        email: "priya@gmail.com",
        department: "EEE",
        year: 3,
        phone: "9876543214"
    },
    {
        name: "Kiran",
        email: "kiran@gmail.com",
        department: "MECH",
        year: 2,
        phone: "9876543215"
    }
];

const seedStudents = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        for (const student of students) {
            await Student.updateOne(
                { email: student.email },
                { $set: student },
                { upsert: true }
            );
        }

        console.log("Student data added successfully!");
        process.exit(0);
    } catch (error) {
        console.error("Error adding student data:", error.message);
        process.exit(1);
    }
};

seedStudents();