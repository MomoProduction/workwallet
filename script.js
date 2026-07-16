const button = document.getElementById("calculatePay");

button.addEventListener("click", function () {

    const hourlyRate = parseFloat(document.getElementById("hourlyRate").value);

    const hoursWorked = parseFloat(document.getElementById("hoursWorked").value);

    const totalPay = hourlyRate * hoursWorked;

    document.getElementById("salaryResult").textContent =
        "Estimated gross pay: £" + totalPay.toFixed(2);

});