function getDepartments() {
    return JSON.parse(localStorage.getItem("departments")) || [];
}

function saveDepartments(departments) {
    localStorage.setItem("departments", JSON.stringify(departments));
}

function displayDepartments() {
    const departments = getDepartments();
    const employees = JSON.parse(localStorage.getItem("employees")) || [];
    const list = document.getElementById("departmentList");

    list.innerHTML = "";

    departments.forEach((department, index) => {
        const count = employees.filter(
            employee => employee.department === department
        ).length;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${department}</td>
            <td>${count}</td>
            <td>
                <button onclick="editDepartment(${index})">Edit</button>
                <button onclick="deleteDepartment(${index})">Delete</button>
            </td>
        `;

        list.appendChild(row);
    });
}

function addDepartment() {
    const input = document.getElementById("departmentName");
    const name = input.value.trim();

    if (!name) {
        alert("Enter department name");
        return;
    }

    const departments = getDepartments();

    if (departments.some(d => d.toLowerCase() === name.toLowerCase())) {
        alert("Department already exists");
        return;
    }

    departments.push(name);

    saveDepartments(departments);
    input.value = "";
    displayDepartments();
}

function editDepartment(index) {
    const departments = getDepartments();
    const newName = prompt("New Department Name:", departments[index]);

    if (newName === null || !newName.trim()) return;

    const name = newName.trim();

    if (departments.some((d, i) =>
        i !== index && d.toLowerCase() === name.toLowerCase()
    )) {
        alert("Department already exists");
        return;
    }

    const oldName = departments[index];

    departments[index] = name;

    saveDepartments(departments);

    const employees = JSON.parse(localStorage.getItem("employees")) || [];

    employees.forEach(employee => {
        if (employee.department === oldName) {
            employee.department = name;
        }
    });

    localStorage.setItem("employees", JSON.stringify(employees));

    displayDepartments();
}

function deleteDepartment(index) {
    const departments = getDepartments();
    const employees = JSON.parse(localStorage.getItem("employees")) || [];

    const name = departments[index];

    if (employees.some(employee => employee.department === name)) {
        alert("Cannot delete a department that has employees");
        return;
    }

    if (!confirm("Delete this department?")) return;

    departments.splice(index, 1);

    saveDepartments(departments);
    displayDepartments();
}

displayDepartments();