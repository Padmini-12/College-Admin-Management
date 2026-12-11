const mongoose = require("mongoose");
require("dotenv").config();

const Faculty = require("./models/Faculty");

const facultyMembers = [
    {
        name: "Dr. Kumar",
        email: "kumar@gmail.com",
        department: "CSE",
        subject: "DBMS",
        salary: 75000
    },
    {
        name: "Dr. Anitha",
        email: "anitha@gmail.com",
        department: "ECE",
        subject: "Digital Electronics",
        salary: 68000
    },
    {
        name: "Mr. Ramesh",
        email: "ramesh@gmail.com",
        department: "CSE",
        subject: "Java Programming",
        salary: 65000
    },
    {
        name: "Ms. Divya",
        email: "divya@gmail.com",
        department: "IT",
        subject: "Web Technologies",
        salary: 60000
    },
    {
        name: "Dr. Suresh",
        email: "suresh@gmail.com",
        department: "EEE",
        subject: "Electrical Machines",
        salary: 72000
    },
    {
        name: "Mr. Prakash",
        email: "prakash@gmail.com",
        department: "MECH",
        subject: "Thermodynamics",
        salary: 70000
    }
];

const seedFaculty = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        for (const faculty of facultyMembers) {
            await Faculty.updateOne(
                { email: faculty.email },
                { $set: faculty },
                { upsert: true }
            );
        }

        console.log("Faculty data added successfully!");
        process.exit(0);
    } catch (error) {
        console.error("Error adding faculty data:", error.message);
        process.exit(1);
    }
};

seedFaculty();