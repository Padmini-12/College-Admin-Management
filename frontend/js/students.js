
const API = "http://localhost:5000/api/students";

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const search = document.getElementById("search");

let students = [];
let editId = null;

// Fetch all students
async function getStudents() {
    studentList.innerHTML = "<tr><td colspan='6'>Loading students...</td></tr>";

    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Unable to load students");
        }

        const data = await response.json();

        students = Array.isArray(data) ? data : [];

        displayStudents(students);

    } catch (error) {
        studentList.innerHTML =
            "<tr><td colspan='6'>Error loading student information</td></tr>";

        console.error("Student fetch error:", error);
    }
}

// Display students
function displayStudents(data) {
    studentList.innerHTML = "";

    if (data.length === 0) {
        studentList.innerHTML =
            "<tr><td colspan='6'>No students found</td></tr>";
        return;
    }

    data.forEach(student => {
        const row = document.createElement("tr");

        [student.name, student.email, student.department,
         student.year, student.phone].forEach(value => {
            const td = document.createElement("td");
            td.textContent = value ?? "";
            row.appendChild(td);
        });

        const action = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editStudent(student);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteStudent(student._id);

        action.append(editButton, deleteButton);
        row.appendChild(action);

        studentList.appendChild(row);
    });
}

// Add / Update student
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const student = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        department: document.getElementById("department").value.trim(),
        year: Number(document.getElementById("year").value),
        phone: document.getElementById("phone").value.trim()
    };

    try {
        const response = await fetch(
            editId ? `${API}/${editId}` : API,
            {
                method: editId ? "PUT" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(student)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Operation failed");
        }

        alert(editId ? "Student updated successfully!" :
                        "Student added successfully!");

        form.reset();
        editId = null;

        form.querySelector("button[type='submit']").textContent =
            "Add Student";

        await getStudents();

    } catch (error) {
        alert(error.message);
    }
});

// Edit student
function editStudent(student) {
    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("department").value = student.department;
    document.getElementById("year").value = student.year;
    document.getElementById("phone").value = student.phone;

    editId = student._id;

    form.querySelector("button[type='submit']").textContent =
        "Update Student";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Delete student
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Delete failed");
        }

        alert("Student deleted successfully!");

        await getStudents();

    } catch (error) {
        alert(error.message);
    }
}

// Search students
search.addEventListener("input", () => {
    const value = search.value.toLowerCase().trim();

    const filtered = students.filter(student =>
        (student.name || "").toLowerCase().includes(value) ||
        (student.email || "").toLowerCase().includes(value)
    );

    displayStudents(filtered);
});

// Load students when page opens
getStudents();
