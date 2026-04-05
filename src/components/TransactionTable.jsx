import { useState } from "react";

const TransactionTable = ({ transactions }) => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = transactions.filter((t) => {
    return (
      t.category.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "all" || t.type === filter)
    );
  });

  return (
    <div className="mt-8 w-full bg-white rounded-xl shadow-md p-5">

      {/* Title */}
      <h2 className="text-center text-xl font-semibold mb-4">
        Transactions
      </h2>

      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between gap-3 mb-5">
        
        <input
          placeholder="Search category..."
          className="border border-gray-300 px-4 py-2 rounded-lg w-full md:w-1/2 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border border-gray-300 px-4 py-2 rounded-lg w-full md:w-40 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 rounded-lg overflow-hidden">

          {/* HEADER */}
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Category</th>
              <th className="p-3 text-right">Amount</th>
              <th className="p-3 text-center">Type</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {filtered.length > 0 ? (
              filtered.map((t) => (
                <tr
                  key={t.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="p-3">{t.date}</td>
                  <td className="p-3">{t.category}</td>

                  <td className="p-3 text-right font-medium">
                    ₹{t.amount}
                  </td>

                  <td className="p-3 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        t.type === "income"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {t.type}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="text-center py-6 text-gray-400"
                >
                  No transactions found
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default TransactionTable;