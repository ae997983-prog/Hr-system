function getEmployees() {
    return JSON.parse(localStorage.getItem("employees")) || [];
}

function saveEmployees(employees) {
    localStorage.setItem("employees", JSON.stringify(employees));
}

// تحميل الأقسام من صفحة Departments
function loadDepartments() {
    let departments = JSON.parse(localStorage.getItem("departments")) || [];

    // إضافة أقسام افتراضية لو مفيش أقسام محفوظة
    if (departments.length === 0) {
        departments = ["IT", "HR", "Sales", "Finance"];
        localStorage.setItem("departments", JSON.stringify(departments));
    }

    const select = document.getElementById("newEmployeeDepartment");
    const filter = document.getElementById("employeeDepartment");

    if (!select || !filter) return;

    const selectedFilter = filter.value;

    select.innerHTML = '<option value="">Select Department</option>';
    filter.innerHTML = '<option value="">All Departments</option>';

    departments.forEach(department => {
        select.innerHTML += `<option value="${department}">${department}</option>`;
        filter.innerHTML += `<option value="${department}">${department}</option>`;
    });

    filter.value = selectedFilter;
}

function openModal() {
    document.getElementById("employeeModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("employeeModal").style.display = "none";
}

function displayEmployees() {
    const employees = getEmployees();
    const list = document.getElementById("employeeList");

    if (!list) return;

    const search = document.getElementById("searchEmployee").value.toLowerCase();
    const department = document.getElementById("employeeDepartment").value;

    list.innerHTML = "";

    employees.forEach((employee, index) => {
        if (!employee.name.toLowerCase().includes(search)) return;
        if (department && employee.department !== department) return;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.name}</td>
            <td>${employee.position}</td>
            <td>${employee.department}</td>
            <td>${employee.salary} EGP</td>
            <td>
                <button onclick="toggleStatus(${index})">
                    ${employee.status}
                </button>
            </td>
            <td>
                <button onclick="viewEmployee(${index})">View</button>
                <button onclick="editEmployee(${index})">Edit</button>
                <button onclick="deleteEmployee(${index})">Delete</button>
            </td>
        `;

        list.appendChild(row);
    });
}

function addEmployee() {
    const name = document.getElementById("employeeName").value.trim();
    const position = document.getElementById("employeePosition").value.trim();
    const department = document.getElementById("newEmployeeDepartment").value;
    const salary = Number(document.getElementById("employeeSalary").value);

    if (!name || !position || !department || !salary || salary <= 0) {
        alert("Please complete all employee information correctly");
        return;
    }

    const employees = getEmployees();

    employees.push({
        id: Date.now(),
        name,
        position,
        department,
        salary,
        status: "Active"
    });

    saveEmployees(employees);

    document.getElementById("employeeName").value = "";
    document.getElementById("employeePosition").value = "";
    document.getElementById("newEmployeeDepartment").value = "";
    document.getElementById("employeeSalary").value = "";

    closeModal();
    displayEmployees();

    alert("Employee added successfully!");
}

function editEmployee(index) {
    const employees = getEmployees();
    const employee = employees[index];

    const name = prompt("New Name:", employee.name);
    if (name === null || !name.trim()) return;

    const position = prompt("New Position:", employee.position);
    if (position === null || !position.trim()) return;

    const department = prompt("New Department:", employee.department);
    if (department === null || !department.trim()) return;

    const salary = Number(prompt("New Salary:", employee.salary));

    if (!Number.isFinite(salary) || salary <= 0) {
        alert("Invalid salary");
        return;
    }

    employee.name = name.trim();
    employee.position = position.trim();
    employee.department = department.trim();
    employee.salary = salary;

    saveEmployees(employees);
    loadDepartments();
    displayEmployees();
}

function deleteEmployee(index) {
    if (!confirm("Delete this employee?")) return;

    const employees = getEmployees();
    employees.splice(index, 1);

    saveEmployees(employees);
    displayEmployees();
}

function toggleStatus(index) {
    const employees = getEmployees();

    employees[index].status =
        employees[index].status === "Active" ? "Inactive" : "Active";

    saveEmployees(employees);
    displayEmployees();
}

function viewEmployee(index) {
    const employee = getEmployees()[index];

    alert(
        "Employee Details\n" +
        "Name: " + employee.name + "\n" +
        "Position: " + employee.position + "\n" +
        "Department: " + employee.department + "\n" +
        "Salary: " + employee.salary + " EGP\n" +
        "Status: " + employee.status
    );
}

loadDepartments();
displayEmployees();