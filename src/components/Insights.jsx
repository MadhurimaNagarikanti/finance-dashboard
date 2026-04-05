const Insights = ({ transactions }) => {
  const expenses = transactions.filter(t => t.type === "expense");

  const highest = expenses.reduce((max, t) =>
    t.amount > max.amount ? t : max,
    expenses[0]
  );

  return (
    <div className="mt-6 text-center">
      <h2 className="font-semibold text-lg mb-2">Insights</h2>
      <p>💸 Highest spending category: {highest?.category}</p>
      <p>📊 Total transactions: {transactions.length}</p>
      <p>💰 Total expenses: ₹{expenses.reduce((a,b)=>a+b.amount,0)}</p>
    </div>
  );
};

export default Insights;