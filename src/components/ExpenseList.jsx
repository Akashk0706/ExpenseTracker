import React from "react";

export default function ExpenseList({ expenses }) {
  if (expenses.length === 0) return <p>No expenses yet.</p>;

  return (
    <ul className="expense-list">
      {expenses.map(({ id, description, amount, date }) => (
        <li key={id} className="expense-item">
          <div>{description}</div>
          <div>${amount.toFixed(2)}</div>
          <div>{date.toLocaleDateString()}</div>
        </li>
      ))}
    </ul>
  );
}
