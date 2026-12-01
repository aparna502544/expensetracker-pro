

let registerNav = document.getElementById("registerNav");
let loginNav = document.getElementById("loginNav");
let welcomeNav = document.getElementById("welcomeNav");
let welcomeUser = document.getElementById("welcomeUser");
let logoutNav = document.getElementById("logoutNav");
let logoutBtn = document.getElementById("logoutBtn");
let expenseBtn = document.getElementById("expenseBtn");

let loggedInUser = JSON.parse(
localStorage.getItem("loggedInUser")
);

if (loggedInUser) {

registerNav.style.display = "none";
loginNav.style.display = "none";

welcomeNav.style.display = "block";
welcomeUser.textContent = "Welcome, " + loggedInUser.name;

logoutNav.style.display = "block";

expenseBtn.style.display = "block";

} else {

registerNav.style.display = "block";
loginNav.style.display = "block";

welcomeNav.style.display = "none";
logoutNav.style.display = "none";

expenseBtn.style.display = "none";

}
if (logoutBtn) {

logoutBtn.addEventListener("click", function () {

    localStorage.removeItem("loggedInUser");

    alert("Logout Successful");

    window.location.href = "home.html";

}
)}

const cards = document.querySelectorAll(".feature-card");

cards.forEach((card) => {

    card.addEventListener("click", function () {

        const title = this.getAttribute("data-title");

        const description = this.getAttribute("data-description");

        document.getElementById("modalTitle").innerText = title;

        document.getElementById("modalDescription").innerText = description;

        const modal = new bootstrap.Modal(
            document.getElementById("featureModal")
        );

        modal.show();

    });

});

const featureDetails = {

    income: {
        title: "💰 Track Income",

        content: `
            <h5>What is Track Income?</h5>

            <p>
                Track Income helps users manage all their earnings
                in one place.
            </p>

            <h5>Features</h5>

            <ul>
                <li>Add monthly salary and other income.</li>
                <li>View all income records.</li>
                <li>Edit existing income details.</li>
                <li>Delete unwanted income records.</li>
            </ul>

            <h5>Example</h5>

            <table class="table table-bordered">
                <tr>
                    <th>Description</th>
                    <th>Amount</th>
                </tr>
                <tr>
                    <td>Monthly Salary</td>
                    <td>₹50,000</td>
                </tr>
                <tr>
                    <td>Freelance</td>
                    <td>₹5,000</td>
                </tr>
            </table>
        `
    },

    expense: {
        title: "💸 Track Expenses",

        content: `
            <h5>What is Track Expenses?</h5>

            <p>
                Track Expenses helps users record and manage
                their daily spending.
            </p>

            <h5>Features</h5>

            <ul>
                <li>Add daily expenses.</li>
                <li>Select expense categories.</li>
                <li>Edit and delete expenses.</li>
                <li>Search and filter transactions.</li>
            </ul>

            <h5>Available Categories</h5>

            <ul>
                <li>Food</li>
                <li>Travel</li>
                <li>Shopping</li>
                <li>Bills</li>
                <li>Others</li>
            </ul>
        `
    },

    balance: {
        title: "📊 Balance Summary",

        content: `
            <h5>What is Balance Summary?</h5>

            <p>
                Balance Summary gives users a clear overview
                of their financial situation.
            </p>

            <h5>Features</h5>

            <ul>
                <li>View total income.</li>
                <li>View total expenses.</li>
                <li>Calculate available balance.</li>
                <li>View financial charts.</li>
            </ul>

            <h5>Example</h5>

            <table class="table table-bordered">
                <tr>
                    <th>Total Income</th>
                    <td>₹50,000</td>
                </tr>
                <tr>
                    <th>Total Expense</th>
                    <td>₹10,000</td>
                </tr>
                <tr>
                    <th>Balance</th>
                    <td>₹40,000</td>
                </tr>
            </table>
        `
    },

    storage: {
        title: "💾 Secure Storage",

        content: `
            <h5>What is Secure Storage?</h5>

            <p>
                Smart Expense Tracker uses LocalStorage
                to save transaction records in the browser.
            </p>

            <h5>Features</h5>

            <ul>
                <li>Save transaction details.</li>
                <li>Data remains after page refresh.</li>
                <li>Store user-specific transaction records.</li>
                <li>Access saved records from the same browser.</li>
            </ul>

            <p class="text-muted">
                Note: LocalStorage is browser storage, not encrypted
                secure cloud storage.
            </p>
        `
    }

};


const cardz = document.querySelectorAll(".feature-card");

cardz.forEach((card) => {

    cardz.addEventListener("click", function () {

        const feature = this.getAttribute("data-feature");

        document.getElementById("modalTitle").innerText =
            featureDetails[feature].title;

        document.getElementById("modalBody").innerHTML =
            featureDetails[feature].content;

        const modal = new bootstrap.Modal(
            document.getElementById("featureModal")
        );

        modal.show();

    });

});