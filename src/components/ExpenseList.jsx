import ExpenseItem from "./ExpenseItem";

function ExpenseList({ expenses, onDeleteClick }) {
  return (
    <ul className="list-group mt-3 overflow-auto expense-list px-1">
      {expenses.map((expense) => (
        <ExpenseItem
          key={expense.id}
          expense={expense}
          onDeleteClick={onDeleteClick}
        />
      ))}
    </ul>
  );
}

export default ExpenseList;
