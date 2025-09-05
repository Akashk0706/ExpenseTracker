import React from "react";

export default function ExpenseTotal({ expenses }) {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  return (
    <div className="expense-total">
      <strong>Total: </strong>${total.toFixed(2)}
    </div>
  );
}
