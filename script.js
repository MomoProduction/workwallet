function showPage(pageId, clickedLink) {
    document.querySelectorAll(".page-section").forEach((page) => {
        page.classList.add("hidden");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.remove("hidden");
    }

    document.querySelectorAll(".sidebar a").forEach((link) => {
        link.classList.remove("active");
    });

    if (clickedLink) {
        clickedLink.classList.add("active");
    }
}

const calculateSalaryButton = document.getElementById("calculateSalary");

function formatMoney(amount) {
    return new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "GBP"
    }).format(amount);
}

function calculateAnnualIncomeTax(annualGross) {
    let personalAllowance = 12570;

    if (annualGross > 100000) {
        personalAllowance = Math.max(
            0,
            personalAllowance - (annualGross - 100000) / 2
        );
    }

    const taxableIncome = Math.max(0, annualGross - personalAllowance);

    const basicBand = 37700;
    const higherBandEnd = 125140 - personalAllowance;

    let tax = 0;

    if (taxableIncome <= basicBand) {
        tax = taxableIncome * 0.20;
    } else if (taxableIncome <= higherBandEnd) {
        tax =
            basicBand * 0.20 +
            (taxableIncome - basicBand) * 0.40;
    } else {
        tax =
            basicBand * 0.20 +
            (higherBandEnd - basicBand) * 0.40 +
            (taxableIncome - higherBandEnd) * 0.45;
    }

    return Math.max(0, tax);
}

function calculateNationalInsurance(periodGross, frequency) {
    const thresholds = {
        weekly: {
            primary: 242,
            upper: 967
        },
        monthly: {
            primary: 1048,
            upper: 4189
        },
        annual: {
            primary: 12570,
            upper: 50270
        }
    };

    const { primary, upper } = thresholds[frequency];

    if (periodGross <= primary) {
        return 0;
    }

    if (periodGross <= upper) {
        return (periodGross - primary) * 0.08;
    }

    return (
        (upper - primary) * 0.08 +
        (periodGross - upper) * 0.02
    );
}

calculateSalaryButton.addEventListener("click", function () {
    const hourlyRate =
        Number(document.getElementById("hourlyRate").value);

    const regularHours =
        Number(document.getElementById("regularHours").value);

    const overtimeHours =
        Number(document.getElementById("overtimeHours").value);

    const overtimeMultiplier =
        Number(document.getElementById("overtimeMultiplier").value);

    const payFrequency =
        document.getElementById("payFrequency").value;

    const pensionRate =
        Number(document.getElementById("pensionRate").value) / 100;

    if (
        hourlyRate < 0 ||
        regularHours < 0 ||
        overtimeHours < 0 ||
        Number.isNaN(hourlyRate) ||
        Number.isNaN(regularHours) ||
        Number.isNaN(overtimeHours)
    ) {
        alert("Please enter valid pay and hours.");
        return;
    }

    const regularPay = hourlyRate * regularHours;

    const overtimePay =
        hourlyRate * overtimeHours * overtimeMultiplier;

    const grossPay = regularPay + overtimePay;

    const annualMultiplier = {
        weekly: 52,
        monthly: 12,
        annual: 1
    };

    const multiplier = annualMultiplier[payFrequency];
    const annualGross = grossPay * multiplier;

    const annualTax = calculateAnnualIncomeTax(annualGross);
    const periodTax = annualTax / multiplier;

    const nationalInsurance =
        calculateNationalInsurance(grossPay, payFrequency);

    const pension = grossPay * pensionRate;

    const netPay =
        grossPay - periodTax - nationalInsurance - pension;

    document.getElementById("regularPayResult").textContent =
        formatMoney(regularPay);

    document.getElementById("overtimePayResult").textContent =
        formatMoney(overtimePay);

    document.getElementById("grossPayResult").textContent =
        formatMoney(grossPay);

    document.getElementById("taxResult").textContent =
        "- " + formatMoney(periodTax);

    document.getElementById("niResult").textContent =
        "- " + formatMoney(nationalInsurance);

    document.getElementById("pensionResult").textContent =
        "- " + formatMoney(pension);

    document.getElementById("netPayResult").textContent =
        formatMoney(netPay);
});