import DashboardCard from "@/components/cards/DashboardCard";
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="p-10">
        <h1 className="text-4xl font-bold mb-8">
          Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <DashboardCard
            title="Total Balance"
            value="₹12,40,000"
          />

          <DashboardCard
            title="Net Worth"
            value="₹18,50,000"
          />

          <DashboardCard
            title="Monthly Income"
            value="₹2,10,000"
          />

          <DashboardCard
            title="Monthly Expense"
            value="₹1,25,000"
          />
        </div>
      </div>
    </DashboardLayout>
  );
}