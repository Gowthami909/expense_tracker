let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const addBtn = document.getElementById("addBtn");
const transactionList = document.getElementById("transactionList");
const balance = document.getElementById("balance");

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function updateBalance() {
    let total = 0;
    transactions.forEach(transaction => {
        total += transaction.amount;
    });
    balance.textContent = "₹" + total;
}

function renderTransactions() {
    transactionList.innerHTML = "";

    transactions.forEach((transaction, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span>${transaction.description} - ₹${transaction.amount}</span>
            <button class="delete-btn" onclick="deleteTransaction(${index})">Delete</button>
        `;

        transactionList.appendChild(li);
    });

    updateBalance();
}

function addTransaction() {
    const description = descriptionInput.value.trim();
    const amount = parseFloat(amountInput.value);

    if (description === "" || isNaN(amount)) return;

    transactions.push({
        description: description,
        amount: amount
    });

    descriptionInput.value = "";
    amountInput.value = "";

    saveTransactions();
    renderTransactions();
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    saveTransactions();
    renderTransactions();
}

addBtn.addEventListener("click", addTransaction);

renderTransactions();
