import { useState } from "react";
import Layout from "../components/Layout";
import SummaryCard from "../components/SummaryCard";
import TransactionTable from "../components/TransactionTable";
import Charts from "../components/Charts";
import Insights from "../components/Insights";
import { transactions } from "../data/mockData";

const Dashboard = () => {
  const [role, setRole] = useState("viewer");

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  return (
    <Layout>

      <h1 className="text-center text-4xl font-bold mb-6">
  Finance Dashboard
</h1>

      {/* ROLE */}
      <div className="text-center mb-6">
        <label>Select Role: </label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border px-2 py-1 ml-2"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        <p className="text-sm mt-2 text-gray-600">
          Current Role: {role}
        </p>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 text-center">
  <SummaryCard title="Balance" value={`₹${balance}`} color="bg-gray-200" />
  <SummaryCard title="Income" value={`₹${income}`} color="bg-green-200" />
  <SummaryCard title="Expenses" value={`₹${expense}`} color="bg-red-200" />
</div>

      {/* TABLE */}
      <h2 className="text-center font-semibold mb-2">Transactions</h2>
      <TransactionTable transactions={transactions} />

      {/* CHARTS */}
      <Charts transactions={transactions} />

      {/* INSIGHTS */}
      <Insights transactions={transactions} />

    </Layout>
  );
};

export default Dashboard;