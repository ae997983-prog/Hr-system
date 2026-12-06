function getEmployees() {
    return JSON.parse(localStorage.getItem("employees")) || [];
}

function getSalaries() {
    return JSON.parse(localStorage.getItem("salaries")) || [];
}

function saveSalaries(salaries) {
    localStorage.setItem("salaries", JSON.stringify(salaries));
}

function loadEmployees() {
    const employees = getEmployees();
    const select = document.getElementById("salaryEmployee");

    employees.forEach(employee => {
        const option = document.createElement("option");
        option.value = employee.id;
        option.textContent = employee.name;
        select.appendChild(option);
    });
}

function calculateSalary() {
    const employeeId = document.getElementById("salaryEmployee").value;
    const bonus = Number(document.getElementById("salaryBonus").value || 0);
    const deduction = Number(document.getElementById("salaryDeduction").value || 0);

    if (!employeeId) {
        alert("Please select an employee");
        return;
    }

    if (bonus < 0 || deduction < 0) {
        alert("Bonus and deduction cannot be negative");
        return;
    }

    const employee = getEmployees().find(
        item => item.id == employeeId
    );

    if (!employee) {
        alert("Employee not found");
        return;
    }

    if (deduction > Number(employee.salary)) {
        alert("Deduction cannot be greater than basic salary");
        return;
    }

    const netSalary = Number(employee.salary) + bonus - deduction;

    const salaries = getSalaries();

    const existingIndex = salaries.findIndex(
        item => item.employeeId == employeeId
    );

    const salaryRecord = {
        employeeId: employee.id,
        employeeName: employee.name,
        basicSalary: Number(employee.salary),
        bonus,
        deduction,
        netSalary
    };

    if (existingIndex >= 0) {
        salaries[existingIndex] = salaryRecord;
    } else {
        salaries.push(salaryRecord);
    }

    saveSalaries(salaries);

    document.getElementById("salaryBonus").value = "";
    document.getElementById("salaryDeduction").value = "";

    displaySalaries();

    alert("Salary calculated successfully!");
}

function displaySalaries() {
    const salaries = getSalaries();
    const employees = getEmployees();
    const list = document.getElementById("salaryList");

    list.innerHTML = "";

    salaries.forEach(record => {
        const employee = employees.find(
            item => item.id == record.employeeId
        );

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${employee ? employee.name : record.employeeName}</td>
            <td>${record.basicSalary.toLocaleString()} EGP</td>
            <td>${record.bonus.toLocaleString()} EGP</td>
            <td>${record.deduction.toLocaleString()} EGP</td>
            <td>${record.netSalary.toLocaleString()} EGP</td>
        `;

        list.appendChild(row);
    });
}

loadEmployees();
displaySalaries();