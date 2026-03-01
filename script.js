let editId = null;

function getStudents() {
    return JSON.parse(localStorage.getItem("students")) || [];
}

function saveStudents(students) {
    localStorage.setItem("students", JSON.stringify(students));
}

document.getElementById("studentForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let students = getStudents();

    const student = {
        id: editId || Date.now(),
        regno: regno.value,
        name: name.value,
        department: department.value,
        year: year.value,
        email: email.value,
        phone: phone.value
    };

    if (editId) {
        students = students.map(s => s.id === editId ? student : s);
        editId = null;
    } else {
        students.push(student);
    }

    saveStudents(students);
    document.getElementById("studentForm").reset();
    loadStudents();
});

function loadStudents() {
    const students = getStudents();
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach(s => {
        table.innerHTML += `
        <tr>
            <td>${s.id}</td>
            <td>${s.regno}</td>
            <td>${s.name}</td>
            <td>${s.department}</td>
            <td>${s.year}</td>
            <td>${s.email}</td>
            <td>${s.phone}</td>
            <td>
                <button onclick="editStudent(${s.id})">Edit</button>
                <button onclick="deleteStudent(${s.id})">Delete</button>
            </td>
        </tr>`;
    });
}

function editStudent(id) {
    const students = getStudents();
    const student = students.find(s => s.id === id);

    regno.value = student.regno;
    name.value = student.name;
    department.value = student.department;
    year.value = student.year;
    email.value = student.email;
    phone.value = student.phone;

    editId = id;
}

function deleteStudent(id) {
    let students = getStudents();
    students = students.filter(s => s.id !== id);
    saveStudents(students);
    loadStudents();
}

function searchStudent() {
    const reg = document.getElementById("searchRegno").value;
    const students = getStudents();
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    const filtered = students.filter(s => s.regno === reg);

    if (filtered.length === 0) {
        table.innerHTML = `<tr><td colspan="8">Student Not Found</td></tr>`;
    } else {
        filtered.forEach(s => {
            table.innerHTML += `
            <tr>
                <td>${s.id}</td>
                <td>${s.regno}</td>
                <td>${s.name}</td>
                <td>${s.department}</td>
                <td>${s.year}</td>
                <td>${s.email}</td>
                <td>${s.phone}</td>
                <td>
                    <button onclick="editStudent(${s.id})">Edit</button>
                    <button onclick="deleteStudent(${s.id})">Delete</button>
                </td>
            </tr>`;
        });
    }
}

loadStudents();