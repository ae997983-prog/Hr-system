function getAttendance() {
    return JSON.parse(localStorage.getItem("attendance")) || [];
}

function saveAttendance(records) {
    localStorage.setItem("attendance", JSON.stringify(records));
}

function loadEmployees() {
    const employees = JSON.parse(localStorage.getItem("employees")) || [];
    const select = document.getElementById("attendanceEmployee");

    employees.forEach(employee => {
        const option = document.createElement("option");
        option.value = employee.id;
        option.textContent = employee.name;
        select.appendChild(option);
    });
}

function getSelectedDate() {
    return document.getElementById("attendanceDate").value;
}

function checkIn() {
    const employeeId = document.getElementById("attendanceEmployee").value;
    const date = getSelectedDate();

    if (!employeeId || !date) {
        alert("Select employee and date first");
        return;
    }

    const records = getAttendance();
    const existing = records.find(
        record => record.employeeId == employeeId && record.date === date
    );

    if (existing) {
        alert("Attendance already recorded for this employee");
        return;
    }

    records.push({
        employeeId,
        date,
        checkIn: new Date().toLocaleTimeString(),
        checkOut: "",
        status: "Present"
    });

    saveAttendance(records);
    displayAttendance();

    alert("Check In recorded successfully!");
}

function checkOut() {
    const employeeId = document.getElementById("attendanceEmployee").value;
    const date = getSelectedDate();

    if (!employeeId || !date) {
        alert("Select employee and date first");
        return;
    }

    const records = getAttendance();

    const record = records.find(
        item => item.employeeId == employeeId && item.date === date
    );

    if (!record) {
        alert("Check In first");
        return;
    }

    if (record.checkOut) {
        alert("Check Out already recorded");
        return;
    }

    record.checkOut = new Date().toLocaleTimeString();

    saveAttendance(records);
    displayAttendance();

    alert("Check Out recorded successfully!");
}

function displayAttendance() {
    const records = getAttendance();
    const employees = JSON.parse(localStorage.getItem("employees")) || [];
    const list = document.getElementById("attendanceList");

    list.innerHTML = "";

    records.slice().reverse().forEach(record => {
        const employee = employees.find(
            item => item.id == record.employeeId
        );

        const name = employee ? employee.name : "Unknown";

        let workingHours = "-";

        if (record.checkIn && record.checkOut) {
            const start = new Date(
                `${record.date} ${record.checkIn}`
            );

            const end = new Date(
                `${record.date} ${record.checkOut}`
            );

            const hours = (end - start) / (1000 * 60 * 60);

            workingHours = hours >= 0 ? hours.toFixed(2) + " Hours" : "-";
        }

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${name}</td>
            <td>${record.date}</td>
            <td>${record.checkIn}</td>
            <td>${record.checkOut || "-"}</td>
            <td>${workingHours}</td>
            <td>${record.status}</td>
        `;

        list.appendChild(row);
    });
}

document.getElementById("attendanceDate").value =
    new Date().toISOString().split("T")[0];

loadEmployees();
displayAttendance();