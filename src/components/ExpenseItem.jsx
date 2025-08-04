function ExpenseItem({ expense, onDeleteClick }) {
  const formattedDate = new Date(expense.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  return (
    <li className="list-group-item bg-dark text-light rounded-2 mb-2">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center">
        <div className="d-flex flex-column">
          <span className="fw-semibold word-break">{expense.name}</span>
          <span className="text-white-50 small mt-1">{formattedDate}</span>
        </div>
        <div className="d-flex justify-content-between justify-content-sm-end align-items-center gap-2 mt-2 mt-sm-0">
          <span className="me-1">Rs. {expense.amount}</span>
          <button
            onClick={() => onDeleteClick(expense.id)}
            className="btn btn-danger btn-sm"
          >
            X
          </button>
        </div>
      </div>
    </li>
  );
}

export default ExpenseItem;
