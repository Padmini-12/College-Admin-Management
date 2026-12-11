const API = "http://localhost:5000/api/faculty";

const form = document.getElementById("facultyForm");
const facultyList = document.getElementById("facultyList");
const search = document.getElementById("search");

let facultyMembers = [];
let editId = null;

// GET all faculty
async function getFaculty() {
    try {
        const response = await fetch(API);
        if (!response.ok) throw new Error("Failed to fetch faculty");

        facultyMembers = await response.json();
        displayFaculty(facultyMembers);
    } catch (error) {
        alert(error.message);
    }
}

// DISPLAY faculty
function displayFaculty(data) {
    facultyList.innerHTML = "";

    data.forEach(faculty => {
        const row = document.createElement("tr");

        const values = [
            faculty.name,
            faculty.email,
            faculty.department,
            faculty.subject,
            faculty.salary
        ];

        values.forEach(value => {
            const td = document.createElement("td");
            td.textContent = value;
            row.appendChild(td);
        });

        const action = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.onclick = () => editFaculty(faculty);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deleteFaculty(faculty._id);

        action.append(editButton, deleteButton);
        row.appendChild(action);

        facultyList.appendChild(row);
    });
}

// ADD / UPDATE faculty
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const faculty = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        department: document.getElementById("department").value,
        subject: document.getElementById("subject").value,
        salary: Number(document.getElementById("salary").value)
    };

    try {
        const response = await fetch(
            editId ? `${API}/${editId}` : API,
            {
                method: editId ? "PUT" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(faculty)
            }
        );

        const result = await response.json();

        if (!response.ok) throw new Error(result.message || "Operation failed");

        alert(editId ? "Faculty updated!" : "Faculty added!");

        form.reset();
        editId = null;
        form.querySelector("button[type='submit']").textContent = "Add Faculty";

        getFaculty();
    } catch (error) {
        alert(error.message);
    }
});

// EDIT faculty
function editFaculty(faculty) {
    document.getElementById("name").value = faculty.name;
    document.getElementById("email").value = faculty.email;
    document.getElementById("department").value = faculty.department;
    document.getElementById("subject").value = faculty.subject;
    document.getElementById("salary").value = faculty.salary;

    editId = faculty._id;
    form.querySelector("button[type='submit']").textContent = "Update Faculty";
}

// DELETE faculty
async function deleteFaculty(id) {
    if (!confirm("Are you sure you want to delete this faculty member?")) return;

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();
        if (!response.ok) throw new Error(result.message || "Delete failed");

        alert("Faculty deleted!");
        getFaculty();
    } catch (error) {
        alert(error.message);
    }
}

// SEARCH faculty
search.addEventListener("input", function() {
    const value = search.value.toLowerCase();

    const filtered = facultyMembers.filter(faculty =>
        faculty.name.toLowerCase().includes(value) ||
        faculty.email.toLowerCase().includes(value)
    );

    displayFaculty(filtered);
});

getFaculty();