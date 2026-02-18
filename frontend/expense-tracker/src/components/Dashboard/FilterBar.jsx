const CATEGORIES = [
  { id: "all", label: "All Expenses", icon: "📋" },
  { id: "food", label: "Food & Drinks", icon: "🍕" },
  { id: "groceries", label: "Groceries", icon: "🛒" },
  { id: "travel", label: "Travel", icon: "✈️" },
  { id: "health", label: "Health", icon: "💊" },
];

function FilterBar({
  searchTerm,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  onAddBudget,
  onAddExpense,
}) {
  return (
    <div className="filter-bar">
      <div className="search-input">
        <svg
          className="search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="category-filters">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id)}
            className={`category-btn ${activeCategory === cat.id ? "category-btn--active" : ""}`}
          >
            <span className="category-icon">{cat.icon}</span>

            <span className="category-label">{cat.label}</span>
          </button>
        ))}
      </div>
      <div className="action-buttons">
        <button onClick={onAddBudget} className="btn btn--primary">
          <span>+</span> Add Budget
        </button>

        <button onClick={onAddExpense} className="btn btn--accent">
          <span>+</span> Add Expense
        </button>
      </div>
    </div>
  );
}

export default FilterBar;
