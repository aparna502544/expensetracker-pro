
let loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser")
);

if (!loggedInUser) {
    window.location.href = "index.html";
}
let budgetKey = "budget_" + loggedInUser.email;

let budget = Number(localStorage.getItem(budgetKey)) || 0;

let storageKey = "transactions_" + loggedInUser.email;

const expenseForm = document.getElementById("expenseForm");

const amount = document.getElementById("amount");
const description = document.getElementById("description");
const category = document.getElementById("category");
const date = document.getElementById("date");
const type = document.getElementById("type");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const tableBody = document.getElementById("tableBody");

const search = document.getElementById("search");
const filter = document.getElementById("filter");

let moreFeaturesBtn = document.getElementById("moreFeaturesBtn");

let featuresMenu = document.getElementById("featuresMenu");

let budgetOption = document.getElementById("budgetOption");

let reportOption = document.getElementById("reportOption");

let budgetSection = document.getElementById("budgetSection");

let transactions =
    JSON.parse(localStorage.getItem(storageKey)) || [];

let editIndex = -1;

let doughnutChart;
let pieChart;

showData();
updateSummary();
updateCharts();

expenseForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let transaction = {
        amount: Number(amount.value),
        description: description.value,
        category: category.value,
        date: date.value,
        type: type.value
    };

    if (editIndex === -1) {
        transactions.push(transaction);
    } else {
        transactions[editIndex] = transaction;
        editIndex = -1;
    }

    localStorage.setItem(
        storageKey,
        JSON.stringify(transactions)
    );

    showData();
    updateSummary();
    updateCharts();
    updateBudget();

    showBudgetHistory();
    expenseForm.reset();
});

function showData() {
    tableBody.innerHTML = "";

    transactions.forEach(function (item, index) {
        tableBody.innerHTML += `
        <tr>
            <td>₹${item.amount}</td>
            <td>${item.description}</td>
            <td>${item.category}</td>
            <td>${item.date}</td>
            <td>${item.type}</td>
            <td>
                <button class="btn btn-warning btn-sm"
                    onclick="editData(${index})">Edit</button>

                <button class="btn btn-danger btn-sm"
                    onclick="deleteData(${index})">Delete</button>
            </td>
        </tr>
        `;
    });
}

function updateSummary() {
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(function (item) {
        if (item.type === "income") {
            totalIncome += item.amount;
        } else {
            totalExpense += item.amount;
        }
    });
    if (totalExpense >= totalIncome){
        balance.textContent = "₹0";
    }else{
        balance.textContent = "₹" + (totalIncome - totalExpense);
    }

    // balance.textContent = "₹" + (totalIncome - totalExpense);
    income.textContent = "₹" + totalIncome;
    expense.textContent = "₹" + totalExpense;
}

function deleteData(index) {
    transactions.splice(index, 1);

    localStorage.setItem(
        storageKey,
        JSON.stringify(transactions)
    );

    showData();
    updateSummary();
    updateCharts();
    updateBudget();

    showBudgetHistory();
}

function editData(index) {
    editIndex = index;

    amount.value = transactions[index].amount;
    description.value = transactions[index].description;
    category.value = transactions[index].category;
    date.value = transactions[index].date;
    type.value = transactions[index].type;
}

search.addEventListener("input", function () {
    let value = search.value.toLowerCase();

    tableBody.innerHTML = "";

    transactions.forEach(function (item, index) {
        if (item.description.toLowerCase().includes(value)) {
            tableBody.innerHTML += `
            <tr>
                <td>₹${item.amount}</td>
                <td>${item.description}</td>
                <td>${item.category}</td>
                <td>${item.date}</td>
                <td>${item.type}</td>
                <td>
                    <button class="btn btn-warning btn-sm"
                        onclick="editData(${index})">Edit</button>

                    <button class="btn btn-danger btn-sm"
                        onclick="deleteData(${index})">Delete</button>
                </td>
            </tr>
            `;
        }
    });
});

filter.addEventListener("change", function () {
    tableBody.innerHTML = "";

    transactions.forEach(function (item, index) {
        if (
            filter.value === "All" ||
            item.type === filter.value
        ) {
            tableBody.innerHTML += `
            <tr>
                <td>₹${item.amount}</td>
                <td>${item.description}</td>
                <td>${item.category}</td>
                <td>${item.date}</td>
                <td>${item.type}</td>
                <td>
                    <button class="btn btn-warning btn-sm"
                        onclick="editData(${index})">Edit</button>

                    <button class="btn btn-danger btn-sm"
                        onclick="deleteData(${index})">Delete</button>
                </td>
            </tr>
            `;
        }
    });
});

let welcomeUser = document.getElementById("welcomeUser");

if (loggedInUser && welcomeUser) {
    welcomeUser.textContent = "Welcome, " + loggedInUser.name;
}

function updateCharts() {

let totalIncome = 0;
let totalExpense = 0;

transactions.forEach(function (item) {
    if (item.type === "income") {
        totalIncome += Number(item.amount);
    } else if (item.type === "expense") {
        totalExpense += Number(item.amount);
    }
});

const doughnutCanvas = document.getElementById("doughnutChart");

if (doughnutCanvas) {

    if (doughnutChart) {
        doughnutChart.destroy();
    }

    doughnutChart = new Chart(doughnutCanvas, {
        type: "doughnut",

        data: {
            labels: ["Income", "Expense"],

            datasets: [{
                data: [totalIncome, totalExpense],
                backgroundColor: ["#28a", "#dc3545"],
                borderWidth: 2
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: true
        }
    });
}

// expense by category ahnn calculate cheyunnath
let categories = {};

transactions.forEach(function (item) {

    if (item.type === "expense") {
        if (categories[item.category]) {
            categories[item.category] += Number(item.amount);
        } else {
            categories[item.category] = Number(item.amount);
        }
    }
});
console.log("Pie chart categories:", categories);
console.log("All transactions:", transactions);
const pieCanvas = document.getElementById("pieChart");

if (pieCanvas) {

    if (pieChart) {
        pieChart.destroy();
    }

    pieChart = new Chart(pieCanvas, {
        type: "pie",

        data: {
            labels: Object.keys(categories),

            datasets: [{
                data: Object.values(categories),

                backgroundColor: [
                    "#007bff",
                    "#ffc107",
                    "#28a884",
                    "#dc3545",
                    "#6f42c1"
                ],

                borderWidth: 2
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: true
        }
    });
}
}

moreFeaturesBtn.addEventListener("click", function () {

    if (featuresMenu.style.display === "block") {

        featuresMenu.style.display = "none";

    } else {

        featuresMenu.style.display = "block";

    }

});

budgetOption.addEventListener("click", function () {

    budgetSection.style.display = "block";

    featuresMenu.style.display = "none";

    budgetSection.scrollIntoView({
        behavior: "smooth"
    });

});


let today = new Date();

let currentMonthKey = today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0");

document.getElementById("currentMonth").innerText =
    today.toLocaleString("en-US", {
        month: "long",
        year: "numeric"
    });

let budgetInput = document.getElementById("budgetAmount");

let saveBudgetBtn = document.getElementById("saveBudget");

saveBudgetBtn.addEventListener("click", function () {

    let amount = Number(budgetInput.value);

    if (amount <= 0) {
        alert("Please enter a valid budget");
        return;
    }

    budget = amount;

    localStorage.setItem(budgetKey, budget);

    alert("Budget saved successfully!");

    budgetInput.value = "";

    updateBudget();

});
function updateBudget() {

    let income = 0;
    let expense = 0;

    transactions.forEach(function (transaction) {

        if (transaction.date.slice(0, 7) === currentMonthKey) {

            if (transaction.type === "income") {

                income += Number(transaction.amount);

            }

            else if (transaction.type === "expense") {

                expense += Number(transaction.amount);

            }

        }

    });

    let remaining = budget - expense;

    document.getElementById("totalBudget").innerText = budget;

    document.getElementById("budgetIncome").innerText = income;

    document.getElementById("budgetExpense").innerText = expense;

    document.getElementById("remainingBudget").innerText = remaining;

    let percentage = budget > 0 ? (expense / budget) * 100 : 0;

    document.getElementById("budgetProgress").style.width =
        Math.min(percentage, 100) + "%";

    document.getElementById("budgetProgress").innerText =
        Math.round(percentage) + "%";

    document.getElementById("budgetMessage").innerText =
        remaining < 0
            ? "Warning! Monthly budget exceeded!"
            : "You are within your monthly budget.";

}
function showBudgetHistory() {

    let history = document.getElementById("budgetHistory");

    history.innerHTML = "";

    for (let key in localStorage) {

        if (key.startsWith("monthlyBudget_" + loggedInUser.email + "_")) {

            let month = key.split("_").pop();

            if (month !== currentMonthKey) {

                let amount = localStorage.getItem(key);

                history.innerHTML += `
                    <div class="border p-3 mb-2">
                        <h5>${month}</h5>
                        <p>Budget: ₹${amount}</p>
                    </div>
                `;

            }

        }

    }

}
updateBudget();

showBudgetHistory();

let logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        localStorage.removeItem("loggedInUser");

        alert("Logout Successful");

        window.location.href = "home.html";
    });
}

