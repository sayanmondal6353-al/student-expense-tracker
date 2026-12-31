let budget = Number(localStorage.getItem("budget")) || 0;
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const budgetDisplay = document.getElementById("monthly-budget");
const spentDisplay = document.getElementById("total-spend");
const balanceDisplay = document.getElementById("balance");

const budgetForm = document.getElementById("budget-form");
const expenseForm = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");

function renderTracker() {
  let spent = 0;
  expenseList.innerHTML = "";

  for (let i = 0; i < expenses.length; i++) {
    const item = expenses[i];
    spent = spent + item.amount;

    const newRow = `
      <tr>
        <td>${item.date}</td>
        <td>${item.title}</td>
        <td>${item.category}</td>
        <td>₹${item.amount}</td>
      </tr>
    `;
    expenseList.innerHTML = newRow + expenseList.innerHTML;
  }

  budgetDisplay.innerText = "₹" + budget;
  spentDisplay.innerText = "₹" + spent;
  balanceDisplay.innerText = "₹" + (budget - spent);

  localStorage.setItem("budget", budget);
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

budgetForm.addEventListener("submit", function (event) {
  event.preventDefault();
  budget = Number(document.getElementById("Budget-input").value);
  budgetForm.reset();
  renderTracker();
});

expenseForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const newExpense = {
    title: document.getElementById("title").value,
    amount: Number(document.getElementById("amount").value),
    category: document.getElementById("category").value,
    date: document.getElementById("date").value
  };

  expenses.push(newExpense);
  expenseForm.reset();
  renderTracker();
});

renderTracker();
