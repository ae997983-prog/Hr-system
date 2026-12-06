const employees = JSON.parse(localStorage.getItem("employees")) || [];

const departments = [
    ...new Set(employees.map(employee => employee.department))
];

const totalSalary = employees.reduce(
    (sum, employee) => sum + Number(employee.salary || 0), 0
);

document.getElementById("totalEmployees").textContent = employees.length;

document.getElementById("totalDepartments").textContent = departments.length;

document.getElementById("totalSalaries").textContent =
    totalSalary.toLocaleString() + " EGP";

document.getElementById("activeEmployees").textContent =
    employees.filter(employee => employee.status === "Active").length;

const recent = employees.slice(-5).reverse();

document.getElementById("recentEmployees").innerHTML =
    recent.map(employee => `
        <tr>
            <td>${employee.id}</td>
            <td>${employee.name}</td>
            <td>${employee.position}</td>
            <td>${employee.department}</td>
            <td>${employee.salary} EGP</td>
            <td>${employee.status}</td>
        </tr>
    `).join("");

const chart = document.getElementById("employeeChart");

departments.forEach(department => {
    const count = employees.filter(
        employee => employee.department === department
    ).length;

    const height = employees.length
        ? Math.max((count / employees.length) * 100, 5)
        : 5;

    chart.innerHTML += `
        <div class="bar" style="height:${height}%">
            <span>${department}</span>
        </div>
    `;
});