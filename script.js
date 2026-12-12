let expenses = [
    {
        id: 1,
        title: "Lunch",
        amount: 150,
        category: "Food"
    },
    {
        id: 2,
        title: "Jeepney Fare",
        amount: 30,
        category: "Transport"
    },
    {
        id: 3,
        title: "School Supplies",
        amount: 120,
        category: "Other"
    }
];

const expenseForm = document.getElementById("expenseForm");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");

const expenseList = document.getElementById("expenseList");
const totalAmount = document.getElementById("totalAmount");
const filterCategory = document.getElementById("filterCategory");
const errorMessage = document.getElementById("errorMessage");
function displayExpenses() {
    const selectedCategory = filterCategory.value;

    const filteredExpenses = expenses.filter(function(expense) {
        return selectedCategory === "All" ||
               expense.category === selectedCategory;
    });

    if (filteredExpenses.length === 0) {

        expenseList.innerHTML = "<p class='empty'>No expenses found.</p>";

    } else {

        expenseList.innerHTML = filteredExpenses.map(expense => {

            const { title, amount, category } = expense;

            return `
                <div class="expense-item">
                    <div>
                        <p><strong>${title}</strong></p>
                        <p>${category}</p>
                    </div>

                    <span class="expense-amount">
                        ₱${amount.toFixed(2)}
                    </span>
                </div>
            `;

        }).join("");

    }

    const total = filteredExpenses.reduce((sum, expense) => {
        return sum + expense.amount;
    }, 0);

    totalAmount.textContent = "₱" + total.toFixed(2);

}
expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);
    const category = categoryInput.value;

    if (title === "" || amountInput.value.trim() === "") {
        errorMessage.textContent = "Please fill in all fields.";
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        errorMessage.textContent = "Please enter an amount greater than zero.";
        return;
    }

    const newExpense = {
        id: Date.now(),
        title: title,
        amount: amount,
        category: category
    };

    expenses = [...expenses, newExpense];
    expenseForm.reset();
    errorMessage.textContent = "";
    displayExpenses();

});
filterCategory.addEventListener("change", () => {
    displayExpenses();
});
displayExpenses();
