import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState(() => {
    return JSON.parse(localStorage.getItem("transactions")) || [];
  });

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  const balance = income - expense;

  function addTransaction(e) {
    e.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter valid details");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
      date: new Date().toLocaleDateString()
    };

    setTransactions([...transactions, newTransaction]);
    setTitle("");
    setAmount("");
    setCategory("Food");
    setType("expense");
  }

  function deleteTransaction(id) {
    setTransactions(transactions.filter((item) => item.id !== id));
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Expense Tracker</h1>
        <p>Manage your money smartly</p>
      </header>

      <main className="container">
        <div className="balance-card">
          <p>Total Balance</p>
          <h2>₹{balance.toFixed(2)}</h2>
        </div>

        <div className="summary">
          <div className="summary-card income">
            <p>Total Income</p>
            <h2>₹{income.toFixed(2)}</h2>
          </div>

          <div className="summary-card expense">
            <p>Total Expenses</p>
            <h2>₹{expense.toFixed(2)}</h2>
          </div>
        </div>

        <section className="form-section">
          <h2>Add Transaction</h2>

          <form onSubmit={addTransaction}>
            <input
              type="text"
              placeholder="Enter transaction name"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0.01"
              step="0.01"
            />

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Food</option>
              <option>Travel</option>
              <option>Shopping</option>
              <option>Education</option>
              <option>Salary</option>
              <option>Other</option>
            </select>

            <button type="submit">Add Transaction</button>
          </form>
        </section>

        <section className="history">
          <h2>Transaction History</h2>

          {transactions.length === 0 ? (
            <p className="empty">No transactions added yet.</p>
          ) : (
            transactions.slice().reverse().map((item) => (
              <div className="transaction" key={item.id}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.category} | {item.date}</p>
                </div>

                <div className="transaction-right">
                  <h3 className={item.type}>
                    {item.type === "income" ? "+" : "-"}₹{item.amount.toFixed(2)}
                  </h3>
                  <button
                    className="delete-btn"
                    onClick={() => deleteTransaction(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default App;