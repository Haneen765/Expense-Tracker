const transactionName = document.getElementById("text");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const addBtn = document.getElementById("addBtn");
const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const transactionList = document.getElementById("transactionList");

let transactions = [];

const savedTransactions = localStorage.getItem("transactions");
if (savedTransactions){
    transactions = JSON.parse(savedTransactions);
}

function updateSummary() {
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        }

        if (transaction.type === "expense") {
            totalExpense += transaction.amount;
        }

    });

    income.textContent = `$${totalIncome}`;
    expense.textContent = `$${totalExpense}`;
    balance.textContent = `$${totalIncome - totalExpense}`;
}

function saveTransactions(){

    localStorage.setItem("transactions",
        JSON.stringify(transactions)
    );
}

function renderTransactions() {
    transactionList.innerHTML = "";

    transactions.forEach(function(transaction, index) {

        const li = document.createElement("li");

        li.innerHTML = `
            <span>${transaction.name}</span>
            <span>${transaction.amount}</span>
            <button class="deleteBtn" data-index="${index}">
                Delete
            </button>`
        ;

        transactionList.appendChild(li);
    });

    updateSummary();
}

renderTransactions();


addBtn.addEventListener("click", function() {

    const name = transactionName.value;
    const money = Number(amount.value);
    const transactionType = type.value;

    if (name.trim() === "") {
    alert("Please enter a transaction name.");
    return;
}

if (amount.value === "" || money <= 0) {
    alert("Please enter a valid amount.");
    return;
}

    transactions.push({
        name: name,
        amount: money,
        type: transactionType,
    });
    saveTransactions();

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${name}</span>
        <span>${money}</span>
        <button class="deleteBtn"
        data-index="${transactions.length - 1}">Delete</button>`
    ;

    transactionList.appendChild(li);

    updateSummary();

    transactionName.value = "";
    amount.value = "";
});


transactionList.addEventListener("click", function(e) {

    if (e.target.classList.contains("deleteBtn")) {

        const index = e.target.dataset.index;

        transactions.splice(index, 1);

        saveTransactions();

        e.target.closest("li").remove();

        updateSummary();
    }

});
