const transactions = [
  {
    id: 1,
    description: "Netflix",
    category: "Subscription",
    amount: "₹499",
    date: "01 Jun",
  },
  {
    id: 2,
    description: "Swiggy",
    category: "Food",
    amount: "₹890",
    date: "30 May",
  },
  {
    id: 3,
    description: "Salary",
    category: "Income",
    amount: "₹2,10,000",
    date: "28 May",
  },
];

export default function TransactionTable() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-xl font-bold mb-4">
        Recent Transactions
      </h2>

      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left py-3">
              Description
            </th>
            <th className="text-left py-3">
              Category
            </th>
            <th className="text-right py-3">
              Amount
            </th>
            <th className="text-right py-3">
              Date
            </th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((item) => (
            <tr
              key={item.id}
              className="border-b"
            >
              <td className="py-3">
                {item.description}
              </td>

              <td className="py-3">
                {item.category}
              </td>

              <td className="text-right py-3">
                {item.amount}
              </td>

              <td className="text-right py-3">
                {item.date}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}