import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const CATEGORY_COLORS = {
  food: '#3b82f6',  
  groceries: '#f97316',
  travel: '#6366f1',  
  health: '#22c55e'     
};

const CATEGORY_LABELS = {
  food: 'Food & Drink',
  groceries: 'Groceries',
  travel: 'Travel',
  health: 'Health'
};

function DonutChart({ expenses }) {

  const categoryData = expenses.reduce((acc, expense) => {
    const existing = acc.find(item => item.name === expense.category);
    
    if (existing) {

      existing.value += expense.amount;
    } else {
      acc.push({ 
        name: expense.category,
        value: expense.amount, 
        label: CATEGORY_LABELS[expense.category] || expense.category 
      });
    }
    
    return acc; 
  }, []);

  const formatAmount = (num) => {
    return new Intl.NumberFormat('en-IN').format(num);
  };
  
  const CustomTooltip = ({ active, payload }) => {

    if (active && payload && payload.length) {
      const data = payload[0].payload; 
      return (
        <div className="chart-tooltip">
          <p className="chart-tooltip__label">{data.label}</p>
          <p className="chart-tooltip__value">₹{formatAmount(data.value)}</p>
        </div>
      );
    }
    return null; 
  };

  return (
    <div className="chart-card">
      
      <h3 className="chart-card__title">Expense Chart</h3>
      <div className="donut-chart-container">
        
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={categoryData}     
              cx="50%"                
              cy="50%"           
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"        
            >
              {categoryData.map((entry) => (
                <Cell 
                  key={entry.name} 
                  fill={CATEGORY_COLORS[entry.name] || '#94a3b8'} 
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            
          </PieChart>
        </ResponsiveContainer>
        <div className="donut-center-label">
          <span>All</span>
        </div>
        
      </div>

      <div className="chart-legend">
        {categoryData.map(item => (
          <div key={item.name} className="chart-legend__item">
            <span 
              className="chart-legend__dot" 
              style={{ backgroundColor: CATEGORY_COLORS[item.name] || '#94a3b8' }}
            />
            <span className="chart-legend__label">{item.label}</span>
          </div>
        ))}
      </div>
      
    </div>
  );
}
export default DonutChart;