import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const CATEGORY_COLORS = {
  food: "#3b82f6",
  groceries: "#f97316",
  travel: "#6366f1",
  health: "#22c55e",
};

function BarChart({ expenses }) {
  const monthOrder = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const monthlyData = expenses.reduce((acc, expense) => {
    const date = new Date(expense.date);
    const monthKey = date.toLocaleString("default", { month: "short" });

    let existing = acc.find((item) => item.month === monthKey);

    if (existing) {
      existing[expense.category] =
        (existing[expense.category] || 0) + expense.amount;
      existing.total += expense.amount;
    } else {
      acc.push({
        month: monthKey,
        [expense.category]: expense.amount,
        total: expense.amount,
      });
    }

    return acc;
  }, []);

  monthlyData.sort((a, b) => {
    return monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month);
  });

  const formatAmount = (num) => {
    return new Intl.NumberFormat("en-IN").format(num);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="chart-tooltip">
          <p className="chart-tooltip__label">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: ₹{formatAmount(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-card">
      <h3 className="chart-card__title">Expenses Tracker</h3>

      <ResponsiveContainer width="100%" height={250}>
        <RechartsBarChart data={monthlyData} barCategoryGap="20%">
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#e2e8f0"
          />

          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748b", fontSize: 12 }}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748b", fontSize: 12 }}
            tickFormatter={(value) => `${value / 1000}k`}
          />

          <Tooltip content={<CustomTooltip />} />

          <Legend
            wrapperStyle={{ paddingTop: "10px" }}
            iconType="circle"
            iconSize={8}
          />

          <Bar
            dataKey="food"
            stackId="a"
            fill={CATEGORY_COLORS.food}
            name="Food & Drink"
            radius={[0, 0, 0, 0]}
          />

          <Bar
            dataKey="groceries"
            stackId="a"
            fill={CATEGORY_COLORS.groceries}
            name="Groceries"
          />

          <Bar
            dataKey="travel"
            stackId="a"
            fill={CATEGORY_COLORS.travel}
            name="Travel"
          />

          <Bar
            dataKey="health"
            stackId="a"
            fill={CATEGORY_COLORS.health}
            name="Health"
            radius={[4, 4, 0, 0]}
          />
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
}
export default BarChart;
