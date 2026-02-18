function StatsCard({ title, amount, variant = "default" }) {
  const getVariantClass = () => {
    switch (variant) {
      case "primary":
        return "stats-card--primary";
      case "danger":
        return "stats-card--danger";
      default:
        return "";
    }
  };

  const formatAmount = (num) => {
    return new Intl.NumberFormat("en-IN").format(num);
  };

  return (
    <div className={`stats-card ${getVariantClass()}`}>
      <p className="stats-card__title">{title}</p>

      <p className="stats-card__amount">₹{formatAmount(amount)}</p>
    </div>
  );
}

function StatsCards({ budget, totalExpense, remaining }) {
  return (
    <div className="stats-cards">
      <StatsCard title="Total Budget" amount={budget} variant="primary" />
      <StatsCard title="Total Expense" amount={totalExpense} />
      <StatsCard
        title="Remaining Budget"
        amount={remaining}
        variant={remaining < 0 ? "danger" : "default"}
      />
    </div>
  );
}

export default StatsCards;
