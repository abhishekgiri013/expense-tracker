// 1️⃣ CONNECT HTML ELEMENTS

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const listEl = document.getElementById("list");
const form = document.getElementById("form");
const textInput = document.getElementById("text");
const amountInput = document.getElementById("amount");

// 2️⃣ LOAD TRANSACTIONS FROM LOCAL STORAGE
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// 3️⃣ ADD TRANSACTION TO DOM (ONE ROW)
function addTransactionToDOM(transaction) {
  const sign = transaction.amount < 0 ? "-" : "+";

  const item = document.createElement("li");
  item.classList.add(transaction.amount < 0 ? "minus" : "plus");

  item.innerHTML = `
    <span>${transaction.text}</span>
    <span>${sign}₹${Math.abs(transaction.amount)}</span>
    <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">❌</button>
  `;

  listEl.appendChild(item);
}

function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  saveTransactions();
  init();
}

// 4️⃣ UPDATE BALANCE, INCOME & EXPENSE
function updateValues() {
  const amounts = transactions.map(t => t.amount);

  const total = amounts.reduce((acc, val) => acc + val, 0);
  const income = amounts
    .filter(val => val > 0)
    .reduce((acc, val) => acc + val, 0);
  const expense = amounts
    .filter(val => val < 0)
    .reduce((acc, val) => acc + val, 0);

  balanceEl.textContent = `₹${total}`;
  incomeEl.textContent = `₹${income}`;
  expenseEl.textContent = `₹${Math.abs(expense)}`;
}

// 5️⃣ SAVE TO LOCAL STORAGE
function saveTransactions() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// 6️⃣ INITIALIZE APP (RENDER EVERYTHING)
function init() {
  listEl.innerHTML = "";

  transactions.forEach(addTransactionToDOM);
  updateValues();
}

init();

// 7️⃣ HANDLE FORM SUBMIT
form.addEventListener("submit", e => {
  e.preventDefault();

  const text = textInput.value.trim();
  const amount = +amountInput.value;

  if (text === "" || amount === 0) return;

  const transaction = {
    id: Date.now(),
    text,
    amount
  };

  transactions.push(transaction);

  addTransactionToDOM(transaction);
  updateValues();
  saveTransactions();

  textInput.value = "";
  amountInput.value = "";
});
