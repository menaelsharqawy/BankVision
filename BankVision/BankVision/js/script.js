
// =====================================
// 1. CUSTOMER DISTRIBUTION CHART
// =====================================

const customerCanvas = document.getElementById("customerChart");

if (customerCanvas && typeof Chart !== "undefined") {
    new Chart(customerCanvas, {
        type: "doughnut",
        data: {
            labels: ["Subscribed", "Not Subscribed"],
            datasets: [{
                data: [5289, 5873],
                backgroundColor: ["#4776e6", "#e7ecf5"],
                borderWidth: 0,
                hoverOffset: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                }
            },
            cutout: "70%"
        }
    });
}


// =====================================
// 2. DASHBOARD MODEL CHART
// =====================================

const modelCanvas = document.getElementById("modelChart");

if (modelCanvas && typeof Chart !== "undefined") {
    new Chart(modelCanvas, {
        type: "bar",
        data: {
            labels: [
                "Logistic Regression",
                "KNN",
                "Decision Tree",
                "Random Forest",
                "SVM"
            ],
            datasets: [{
                label: "Accuracy (%)",
                data: [80.97, 74.70, 78.95, 84.10, 72.68],
                backgroundColor: [
                    "#8da9ef",
                    "#8da9ef",
                    "#8da9ef",
                    "#24a36a",
                    "#8da9ef"
                ],
                borderRadius: 6,
                barThickness: 25
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: value => value + "%"
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}


// =====================================
// 3. ANALYTICS MODEL CHART
// =====================================

const analyticsCanvas = document.getElementById("analyticsModelChart");

if (analyticsCanvas && typeof Chart !== "undefined") {
    new Chart(analyticsCanvas, {
        type: "bar",
        data: {
            labels: [
                "Logistic Regression",
                "KNN",
                "Decision Tree",
                "Random Forest",
                "SVM"
            ],
            datasets: [{
                label: "Accuracy (%)",
                data: [80.97, 74.70, 78.95, 84.10, 72.68],
                backgroundColor: [
                    "#8da9ef",
                    "#8da9ef",
                    "#8da9ef",
                    "#24a36a",
                    "#8da9ef"
                ],
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: value => value + "%"
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}


// =====================================
// 4. CUSTOMER SEARCH
// =====================================

const customerSearch = document.getElementById("customerSearch");

if (customerSearch) {
    customerSearch.addEventListener("input", function() {

        const searchValue = this.value.toLowerCase();

        const rows = document.querySelectorAll(
            "#customersTable tbody tr"
        );

        rows.forEach(function(row) {
            const rowText = row.innerText.toLowerCase();

            row.style.display = rowText.includes(searchValue)
                ? ""
                : "none";
        });
    });
}


// =====================================
// 5. CONNECT FRONTEND WITH ML BACKEND
// =====================================

const predictionForm = document.getElementById("predictionForm");

if (predictionForm) {

    predictionForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const submitButton = predictionForm.querySelector(
            'button[type="submit"]'
        );

        const originalButtonText = submitButton.textContent;

        submitButton.disabled = true;
        submitButton.textContent = "Predicting...";

        try {

            // Collect customer information
            const formData = new FormData(predictionForm);

            const customerData = Object.fromEntries(
                formData.entries()
            );

            // Convert numeric fields to numbers
            const numericFields = [
                "age",
                "balance",
                "day",
                "duration",
                "campaign",
                "pdays",
                "previous"
            ];

            numericFields.forEach(field => {
                customerData[field] = Number(customerData[field]);
            });

            // Send data to Flask Backend
            const response = await fetch(
                "http://127.0.0.1:5000/predict",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(customerData)
                }
            );

            const result = await response.json();

            // Check response
            if (!response.ok) {

                const missing = result.missing_fields
                    ? " Missing fields: " +
                      result.missing_fields.join(", ")
                    : "";

                throw new Error(
                    (result.error || "Prediction failed") + missing
                );
            }

            // Generate customer ID
            const customerId = "C-" + Date.now();

            const date = new Date().toLocaleString();

            // Save customer data
            sessionStorage.setItem(
                "bankvisionCustomer",
                JSON.stringify({
                    ...customerData,
                    customerId
                })
            );

            // Save ML result
            sessionStorage.setItem(
                "bankvisionResult",
                JSON.stringify(result)
            );

            // Save successful prediction to History
            const historyData = JSON.parse(
                localStorage.getItem("bankvisionHistory") || "[]"
            );

            historyData.push({
                id: customerId,
                age: customerData.age,
                job: customerData.job,
                balance: customerData.balance,
                prediction: String(result.result).toLowerCase(),
                probability: result.probability,
                date: date
            });

            localStorage.setItem(
                "bankvisionHistory",
                JSON.stringify(historyData)
            );

            // Go to result page
            window.location.href = "result.html";

        } catch (error) {

            console.error("Prediction Error:", error);

            alert("Prediction Error: " + error.message);

            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;

        }

    });
}


// =====================================
// 6. HISTORY PAGE
// =====================================

const historyTable = document.getElementById("historyTable");

if (historyTable) {

    const historyData = JSON.parse(
        localStorage.getItem("bankvisionHistory") || "[]"
    );

    const total = document.getElementById("historyTotal");
    const yes = document.getElementById("historyYes");
    const no = document.getElementById("historyNo");

    if (total) {
        total.textContent = historyData.length;
    }

    if (yes) {
        yes.textContent = historyData.filter(
            item => item.prediction === "yes"
        ).length;
    }

    if (no) {
        no.textContent = historyData.filter(
            item => item.prediction === "no"
        ).length;
    }

    if (historyData.length > 0) {

        historyTable.innerHTML = "";

        historyData.forEach(function(item) {

            const row = document.createElement("tr");

            const values = [
                item.id,
                item.age,
                item.job,
                item.balance,
                item.prediction,
                item.date
            ];

            values.forEach(function(value) {

                const cell = document.createElement("td");

                cell.textContent = value ?? "";

                row.appendChild(cell);

            });

            historyTable.appendChild(row);

        });

    }
}


// =====================================
// 7. EXPORT HISTORY TO CSV
// =====================================

const exportButton = document.getElementById("exportHistory");

if (exportButton) {

    exportButton.addEventListener("click", function() {

        const historyData = JSON.parse(
            localStorage.getItem("bankvisionHistory") || "[]"
        );

        if (historyData.length === 0) {

            alert("There are no prediction records to export.");

            return;
        }

        const headers = [
            "Customer ID",
            "Age",
            "Job",
            "Balance",
            "Prediction",
            "Date"
        ];

        const rows = historyData.map(item => [
            item.id,
            item.age,
            item.job,
            item.balance,
            item.prediction,
            item.date
        ]);

        // Escape CSV values
        const escapeCSV = value =>
            '"' + String(value ?? "").replace(/"/g, '""') + '"';

        const csvContent = [
            headers,
            ...rows
        ].map(row =>
            row.map(escapeCSV).join(",")
        ).join("\n");

        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const link = document.createElement("a");

        link.href = URL.createObjectURL(blob);
        link.download = "BankVision_History.csv";

        link.click();

        URL.revokeObjectURL(link.href);

    });
}


// =====================================
// 8. DISPLAY REAL ML PREDICTION RESULT
// =====================================

const resultTitle = document.getElementById("resultTitle");

if (resultTitle) {

    const savedResult = JSON.parse(
        sessionStorage.getItem("bankvisionResult") || "null"
    );

    const resultMessage = document.getElementById("resultMessage");
    const resultSymbol = document.getElementById("resultSymbol");
    const resultProbability = document.getElementById(
        "resultProbability"
    );

    if (!savedResult) {

        resultTitle.textContent = "No Prediction Found";

        resultMessage.textContent =
            "Please return to New Prediction and submit customer information.";

        resultSymbol.textContent = "!";

        resultProbability.textContent = "";

    } else {

        const subscribed = Number(savedResult.prediction) === 1;

        resultTitle.textContent = subscribed
            ? "Likely to Subscribe"
            : "Unlikely to Subscribe";

        resultMessage.textContent = savedResult.message ||
            (subscribed
                ? "The model predicts that this customer may subscribe to a term deposit."
                : "The model predicts that this customer may not subscribe to a term deposit."
            );

        resultSymbol.textContent = subscribed ? "✓" : "✕";

        resultProbability.textContent =
            "Probability of subscribing: " +
            savedResult.probability + "%";
    }
}
