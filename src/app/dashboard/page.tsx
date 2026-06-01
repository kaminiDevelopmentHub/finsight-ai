"use client";

import DashboardCard from "@/components/cards/DashboardCard";
import DashboardLayout from "@/components/layout/DashboardLayout";
import SpendingChart from "@/components/charts/SpendingChart";
import TransactionTable from "@/components/common/TransactionTable";
import { useAppSelector } from "@/hooks/reduxHooks";

export default function DashboardPage() {
  const dashboard = useAppSelector(
    (state) => state.dashboard
  );

  return (
    <DashboardLayout>
      <div className="p-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <DashboardCard
  title="Total Balance"
  value={`₹${dashboard.totalBalance.toLocaleString()}`}
  trend="12.5%"
  isPositive={true}
/>

<DashboardCard
  title="Net Worth"
  value={`₹${dashboard.netWorth.toLocaleString()}`}
  trend="8.4%"
  isPositive={true}
/>

<DashboardCard
  title="Monthly Income"
  value={`₹${dashboard.monthlyIncome.toLocaleString()}`}
  trend="6.7%"
  isPositive={true}
/>

<DashboardCard
  title="Monthly Expense"
  value={`₹${dashboard.monthlyExpense.toLocaleString()}`}
  trend="4.2%"
  isPositive={false}
/>
            <SpendingChart />
  <TransactionTable />
        </div>
      </div>
    </DashboardLayout>
  );
}