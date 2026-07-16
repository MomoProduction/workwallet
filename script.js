const button = document.getElementById("calculatePay");

button.addEventListener("click", function () {

    const hourlyRate = parseFloat(document.getElementById("hourlyRate").value);
    const hoursWorked = parseFloat(document.getElementById("hoursWorked").value);

    const gross = hourlyRate * hoursWorked;

    const tax = 0;
    const ni = 0;

    const takeHome = gross - tax - ni;

    document.getElementById("salaryResult").innerHTML = `
        <p><strong>Gross Pay:</strong> £${gross.toFixed(2)}</p>
        <p><strong>Tax:</strong> £${tax.toFixed(2)}</p>
        <p><strong>National Insurance:</strong> £${ni.toFixed(2)}</p>
        <p><strong>Take Home Pay:</strong> £${takeHome.toFixed(2)}</p>
    `;
});