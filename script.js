let expenses = JSON.parse(localStorage.getItem("darkExpenses")) || [];

function addExpense() {
    const title = document.getElementById("title").value;
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;

    if (!title || !amount) {
        alert("Enter valid details");
        return;
    }

    expenses.push({ title, amount, category });
    localStorage.setItem("darkExpenses", JSON.stringify(expenses));

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";

    displayExpenses();
}

function displayExpenses() {
    let total = 0;

    ["Food", "Travel", "Shopping", "Bills"].forEach(cat => {
        document.getElementById(cat).innerHTML = "";
    });

    expenses.forEach(exp => {
        const li = document.createElement("li");
        li.innerHTML = `<span>${exp.title}</span><span>₹${exp.amount}</span>`;
        document.getElementById(exp.category).appendChild(li);
        total += exp.amount;
    });

    document.getElementById("total").innerText = total;
}

displayExpenses();

