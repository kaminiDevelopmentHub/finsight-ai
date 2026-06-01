"use client";

import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
} from "recharts";

const data = [
    {
        month: "Jan",
        income: 210000,
        expense: 120000,
    },
    {
        month: "Feb",
        income: 220000,
        expense: 130000,
    },
    {
        month: "Mar",
        income: 215000,
        expense: 125000,
    },
    {
        month: "Apr",
        income: 240000,
        expense: 140000,
    },
    {
        month: "May",
        income: 250000,
        expense: 135000,
    },
];

export default function SpendingChart() {
    return (
        <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">
                Monthly Spending
            </h2>
            <div className="flex justify-between mb-4">
                <div>
                    <p className="text-sm text-gray-500">
                        Average Savings
                    </p>

                    <p className="font-bold text-green-600">
                        ₹95,000
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Savings Rate
                    </p>

                    <p className="font-bold text-blue-600">
                        43%
                    </p>
                </div>
            </div>

            <ResponsiveContainer
                width="100%"
                height={300}
            >
                <LineChart data={data}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />

                    <Line
                        type="monotone"
                        dataKey="income"
                        stroke="#16a34a"
                        strokeWidth={3}
                        name="Income"
                    />

                    <Line
                        type="monotone"
                        dataKey="expense"
                        stroke="#dc2626"
                        strokeWidth={3}
                        name="Expense"
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}