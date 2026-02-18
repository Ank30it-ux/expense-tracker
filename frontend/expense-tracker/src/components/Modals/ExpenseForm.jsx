import { useState, useEffect } from "react";

const CATEGORIES = [
  { value: "food", label: "Food & Drinks" },
  { value: "groceries", label: "Groceries" },
  { value: "travel", label: "Travel" },
  { value: "health", label: "Health" },
];

function ExpenseForm({ onSubmit, initialData = null }) {
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    category: "",
    amount: "",
  });

  const [errors, setErrors] = useState({});
  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        date: initialData.date || "",
        category: initialData.category || "",
        amount: initialData.amount?.toString() || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Expense name is required";
    }

    if (!formData.date) {
      newErrors.date = "Date is required";
    }

    if (!formData.category) {
      newErrors.category = "Please select a category";
    }

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = "Please enter a valid amount";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    onSubmit({
      ...formData,
      amount: parseFloat(formData.amount),
      id: initialData?.id || crypto.randomUUID(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="expense-form">
      <div className="form-group">
        <label className="form-label">
          Expense Name<span className="required">*</span>
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Expense Name"
          className={`form-input ${errors.name ? "form-input--error" : ""}`}
        />

        {errors.name && <p className="form-error">{errors.name}</p>}
      </div>

      <div className="form-group">
        <label className="form-label">
          Date<span className="required">*</span>
        </label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          placeholder="dd/mm/yyyy"
          className={`form-input ${errors.date ? "form-input--error" : ""}`}
        />
        {errors.date && <p className="form-error">{errors.date}</p>}
      </div>

      <div className="form-group">
        <label className="form-label">
          Category<span className="required">*</span>
        </label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className={`form-input form-select ${errors.category ? "form-input--error" : ""}`}
        >
          <option value="">Choose a Category</option>

          {CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>

        {errors.category && <p className="form-error">{errors.category}</p>}
      </div>

      <div className="form-group">
        <label className="form-label">
          Amount<span className="required">*</span>
        </label>
        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          placeholder="Enter Amount"
          min="0"
          step="0.01"
          className={`form-input ${errors.amount ? "form-input--error" : ""}`}
        />
        {errors.amount && <p className="form-error">{errors.amount}</p>}
      </div>

      <button type="submit" className="btn btn--primary btn--full">
        <span>+</span> {initialData ? "Update" : "Add"} Expense
      </button>
    </form>
  );
}
export default ExpenseForm;
