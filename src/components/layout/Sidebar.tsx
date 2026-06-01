import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">
      <h2 className="text-2xl font-bold mb-8">
        FinSight AI
      </h2>

      <nav className="space-y-4">
        <Link
          href="/dashboard"
          className="block hover:text-blue-400"
        >
          Dashboard
        </Link>

        <Link
          href="/portfolio"
          className="block hover:text-blue-400"
        >
          Portfolio
        </Link>

        <Link
          href="/analytics"
          className="block hover:text-blue-400"
        >
          Analytics
        </Link>

        <Link
          href="/settings"
          className="block hover:text-blue-400"
        >
          Settings
        </Link>
      </nav>
    </aside>
  );
}