interface DashboardCardProps {
  title: string;
  value: string;
  trend?: string;
  isPositive?: boolean;
}

export default function DashboardCard({
  title,
  value,
  trend,
  isPositive = true,
}: DashboardCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 p-6 shadow-md bg-white">
      <h3 className="text-gray-500 text-sm">
        {title}
      </h3>

      <p className="text-2xl font-bold mt-2">
        {value}
      </p>

      {trend && (
        <p
          className={`mt-3 text-sm font-medium ${
            isPositive
              ? "text-green-600"
              : "text-red-600"
          }`}
        >
          {isPositive ? "↑" : "↓"} {trend}
        </p>
      )}
    </div>
  );
}