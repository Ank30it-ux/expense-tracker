function ExpenseRow({ expense, serialNumber, onEdit, onDelete }) {
  
  const formatAmount = (num) => {
    return new Intl.NumberFormat('en-IN').format(num);
  };

  return (
    <tr className="expense-row">
      
      <td className="expense-row__cell expense-row__cell--serial">
        {serialNumber}
      </td>
      
      <td className="expense-row__cell expense-row__cell--name">
        {expense.name}
      </td>
      
      <td className="expense-row__cell expense-row__cell--amount">
        {formatAmount(expense.amount)}
      </td>
      <td className="expense-row__cell expense-row__cell--actions">
        <div className="expense-actions">
          <button
            onClick={onEdit} 
            className="action-btn action-btn--edit"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            Edit
          </button>
          
          <button
            onClick={onDelete}  
            className="action-btn action-btn--delete"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3,6 5,6 21,6"/>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
            Delete
          </button>
          
        </div>
      </td>
    </tr>
  );
}


function ExpenseTable({ expenses, onEdit, onDelete }) {
  
  if (expenses.length === 0) {
    return (
      <div className="expense-table-empty">
        <p className="expense-table-empty__title">No expenses found</p>
        <p className="expense-table-empty__subtitle">
          Add your first expense to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="expense-table-container">
      
      <table className="expense-table">
        <thead>
          <tr>
            <th>Sr.</th>  
            <th>Expense</th>  
            <th>Amount</th>      
            <th>Edit / Delete</th> 
          </tr>
        </thead>
        
        <tbody>
          {expenses.map((expense, index) => (
            <ExpenseRow
              key={expense.id}          
              expense={expense}      
              serialNumber={index + 1} 
              onEdit={() => onEdit(expense)}     
              onDelete={() => onDelete(expense)} 
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ExpenseTable;