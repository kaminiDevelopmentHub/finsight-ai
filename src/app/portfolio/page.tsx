"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAppSelector } from "@/hooks/reduxHooks";

export default function PortfolioPage() {
  const portfolio = useAppSelector(
    (state) => state.portfolio
  );

  return (
    <DashboardLayout>
      <div className="p-10">
        <h1 className="text-4xl font-bold mb-8">
          Portfolio
        </h1>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-bold">
            Total Portfolio Value
          </h2>

          <p className="text-3xl font-bold mt-3">
            ₹{portfolio.totalValue.toLocaleString()}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {portfolio.stocks.map((stock) => (
            <div
              key={stock.name}
              className="bg-white p-6 rounded-xl shadow-md"
            >
              <h3 className="font-semibold">
                {stock.name}
              </h3>

              <p className="mt-2">
                ₹{stock.value.toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}