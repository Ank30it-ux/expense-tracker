import { useState } from "react";

function BudgetForm({ onSubmit }) {
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    onSubmit(parseFloat(amount));
  };
  const handleChange = (e) => {
    setAmount(e.target.value);
    if (error) setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="budget-form">
      <div className="form-group">
        <label className="form-label">
          Amount<span className="required">*</span>
        </label>
        <input
          type="number"
          value={amount}
          onChange={handleChange}
          placeholder="Enter Amount"
          min="0"
          step="0.01"
          className={`form-input ${error ? "form-input--error" : ""}`}
        />

        {error && <p className="form-error">{error}</p>}
      </div>
      <button type="submit" className="btn btn--primary btn--full">
        <span>+</span> Add Budget
      </button>
    </form>
  );
}
export default BudgetForm;
