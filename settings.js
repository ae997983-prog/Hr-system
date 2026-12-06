function saveSettings() {
    const settings = {
        companyName: document.getElementById("companyName").value.trim(),
        managerName: document.getElementById("managerName").value.trim(),
        companyEmail: document.getElementById("companyEmail").value.trim(),
        currency: document.getElementById("currency").value
    };

    if (!settings.companyName || !settings.managerName || !settings.companyEmail) {
        alert("Please complete all information");
        return;
    }

    localStorage.setItem("companySettings", JSON.stringify(settings));

    alert("Settings saved successfully!");
}

function loadSettings() {
    const settings = JSON.parse(
        localStorage.getItem("companySettings")
    );

    if (!settings) return;

    document.getElementById("companyName").value = settings.companyName;
    document.getElementById("managerName").value = settings.managerName;
    document.getElementById("companyEmail").value = settings.companyEmail;
    document.getElementById("currency").value = settings.currency;
}

loadSettings();