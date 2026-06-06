import { useState } from "react";
import axios from "axios";

export default function ExpenseTrackerApp() {
  const [expense, setExpense] = useState({
    description: "",
    amount: 0,
    category: "Food",
    date: "",
    budget: 0,
  });

  const [expenses, setExpenses] = useState([]);

  async function handleAddExpense() {
    try {
      const response = await axios.post(
        "http://localhost:8080/expenses",
        expense
      );

      setExpenses((prev) => [...prev, response.data.data]); // ✅ FIXED
    } catch (error) {
      console.error("Error adding expense:", error);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-6">
        {/* Expense Form */}
        <div className="bg-white rounded-3xl shadow-lg p-6 h-fit">
          <h1 className="text-3xl font-bold mb-6">Expense Tracker</h1>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Expense Description"
              className="w-full border rounded-xl p-3"
              value={expense.description}
              onChange={(e) =>
                setExpense({
                  ...expense,
                  description: e.target.value,
                })
              }
            />

            <input
              type="number"
              placeholder="Expense Amount"
              className="w-full border rounded-xl p-3"
              value={expense.amount}
              onChange={(e) =>
                setExpense({
                  ...expense,
                  amount: parseFloat(e.target.value) || 0,
                })
              }
            />

            <select
              className="w-full border rounded-xl p-3"
              value={expense.category}
              onChange={(e) =>
                setExpense({
                  ...expense,
                  category: e.target.value,
                })
              }
            >
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Health">Health</option>
              <option value="Other">Other</option>
            </select>

            <input
              type="date"
              className="w-full border rounded-xl p-3"
              value={expense.date}
              onChange={(e) =>
                setExpense({
                  ...expense,
                  date: e.target.value,
                })
              }
            />

            <div className="flex gap-4">
              <button
                className="flex-1 bg-black text-white rounded-xl p-3 font-semibold hover:opacity-90"
                onClick={handleAddExpense}
              >
                Add Expense
              </button>

              <button className="flex-1 bg-blue-600 text-white rounded-xl p-3 font-semibold hover:opacity-90">
                Update Expense
              </button>
            </div>
          </div>

          {/* Monthly Budget */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">
              Monthly Budget
            </h2>

            <input
              type="number"
              placeholder="Set Monthly Budget"
              className="w-full border rounded-xl p-3"
              value={expense.budget}
              onChange={(e) =>
                setExpense({
                  ...expense,
                  budget: parseFloat(e.target.value) || 0,
                })
              }
            />

            {expenses.reduce(
              (total, item) => total + Number(item.amount || 0),
              0
            ) > expense.budget &&
              expense.budget > 0 && (
                <div className="mt-4 bg-red-100 text-red-700 p-3 rounded-xl">
                  Warning: Monthly budget exceeded!
                </div>
              )}
          </div>

          {/* Export Button */}
          <button className="mt-8 w-full bg-green-600 text-white rounded-xl p-3 font-semibold hover:opacity-90">
            Export Expenses as CSV
          </button>
        </div>

        {/* Right Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Summary Cards */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h3 className="text-gray-500">Total Expenses</h3>
              <p className="text-3xl font-bold mt-2">
                ₹
                {expenses
                  .reduce(
                    (total, item) =>
                      total + Number(item.amount || 0),
                    0
                  )
                  .toFixed(2)}
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h3 className="text-gray-500">
                Current Month Expenses
              </h3>
              <p className="text-3xl font-bold mt-2">
                ₹
                {expenses
                  .reduce(
                    (total, item) =>
                      total + Number(item.amount || 0),
                    0
                  )
                  .toFixed(2)}
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h3 className="text-gray-500">Monthly Budget</h3>
              <p className="text-3xl font-bold mt-2">
                ₹{expense.budget.toFixed(2)}
              </p>
            </div>
          </div>

          {/* Expense List */}
          <div className="bg-white rounded-3xl shadow-lg p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <h2 className="text-2xl font-bold">
                All Expenses
              </h2>

              <div className="flex gap-4 flex-wrap">
                <select className="border rounded-xl p-2">
                  <option>All Categories</option>
                  <option>Food</option>
                  <option>Transport</option>
                  <option>Shopping</option>
                  <option>Bills</option>
                  <option>Entertainment</option>
                  <option>Health</option>
                  <option>Other</option>
                </select>

                <select className="border rounded-xl p-2">
                  <option>January</option>
                  <option>February</option>
                  <option>March</option>
                  <option>April</option>
                  <option>May</option>
                  <option>June</option>
                  <option>July</option>
                  <option>August</option>
                  <option>September</option>
                  <option>October</option>
                  <option>November</option>
                  <option>December</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              {expenses.length === 0 ? (
                <p className="text-gray-500">
                  No expenses added yet.
                </p>
              ) : (
                expenses.map((item, index) => (
                  <div
                    key={index}
                    className="border rounded-2xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                  >
                    <div>
                      <h3 className="font-semibold text-lg">
                        {item.description}
                      </h3>
                      <p className="text-gray-500">
                        {item.category} • {item.date}
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-bold text-xl">
                        ₹{item.amount}
                      </span>

                      <button className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl">
                        Edit
                      </button>

                      <button className="bg-red-100 text-red-700 px-4 py-2 rounded-xl">
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}