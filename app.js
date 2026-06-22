import { getStudentsAPI, addStudentAPI } from "./api.js";

let localStudents = [];

const studentForm = document.getElementById("studentForm");
const studentTableBody = document.getElementById("studentTableBody");

const renderTable = (dataArray) => {
    studentTableBody.innerHTML = "";

    if (!Array.isArray(dataArray) || dataArray.length === 0) {
        studentTableBody.innerHTML = `
            <tr>
                <td colspan="4" style="text-align: center;">No student records found.</td>
            </tr>
        `;
        return;
    }

    dataArray.forEach((student, index) => {
        studentTableBody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${student.firstName}</td>
                <td>${student.lastName}</td>
                <td>${student.email}</td>
            </tr>
        `;
    });
};



studentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const studentData = {
        firstName: document.getElementById("firstName").value.trim(),
        lastName: document.getElementById("lastName").value.trim(),
        email: document.getElementById("email").value.trim()
    };

    if (
        !studentData.firstName ||
        !studentData.lastName ||
        !studentData.email
    ) {
        alert("All input fields must be filled out.");
        return;
    }

    addStudentAPI(studentData);

    localStudents = getStudentsAPI();
    renderTable(localStudents);

    studentForm.reset();
});

const initApp = () => {
    localStudents = getStudentsAPI();
    renderTable(localStudents);
}

initApp();