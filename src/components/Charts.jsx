import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const Charts = ({ transactions }) => {
  const lineData = transactions.map((t) => ({
    date: t.date,
    amount: t.amount,
  }));

  const expenseData = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => {
      const found = acc.find((a) => a.name === curr.category);
      if (found) found.value += curr.amount;
      else acc.push({ name: curr.category, value: curr.amount });
      return acc;
    }, []);

  const COLORS = ["#14b8a6", "#3b82f6", "#f59e0b"];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

      {/* Line */}
      <div>
        <h3 className="text-center mb-2 text-gray-700">
          Spending Trend
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={lineData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="amount" stroke="#6366f1" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Pie */}
      <div>
        <h3 className="text-center mb-2 text-gray-700">
          Expense Breakdown
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie data={expenseData} dataKey="value">
              {expenseData.map((e, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default Charts;