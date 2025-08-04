import { useState } from "react";

function ExpenseForm({ onAdd }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !amount || parseFloat(amount) <= 0) return;
    onAdd({
      id: Date.now(),
      name,
      amount: parseFloat(amount),
      date: new Date().toISOString(),
    });
    setName("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit} className="d-flex flex-column gap-2">
      <input
        type="text"
        className="form-control"
        placeholder="Expense name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        className="form-control"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button type="submit" className="btn btn-light fw-bold">
        Add Expense
      </button>
    </form>
  );
}

export default ExpenseForm;
