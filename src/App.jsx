import { useState, useEffect } from "react";
import Header from "./components/Header";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import DeleteModal from "./components/DeleteModal";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses([expense, ...expenses]);
  };

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setShowModal(true);
  };

  const confirmDelete = () => {
    setExpenses(expenses.filter((exp) => exp.id !== selectedId));
    setShowModal(false);
  };

  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="bg-dark text-light min-vh-100 d-flex justify-content-center align-items-center mx-4">
      <div className="bg-secondary bg-opacity-25 p-4 rounded-4 shadow border border-light-subtle  w-100 container">
        <Header />
        <ExpenseForm onAdd={addExpense} />
        <div className="text-center my-3 fs-5 fw-semibold">
          Total: Rs. {total}
        </div>
        <ExpenseList expenses={expenses} onDeleteClick={handleDeleteClick} />
        <DeleteModal
          show={showModal}
          onClose={() => setShowModal(false)}
          onConfirm={confirmDelete}
        />
      </div>
    </div>
  );
}

export default App;
