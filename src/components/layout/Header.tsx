import { FiBell } from "react-icons/fi";
export default function Header() {
  return (
    <header className="bg-white border-b px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">
        Dashboard
      </h1>

      <div className="flex items-center gap-6">
        <FiBell size={22} />

        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-blue-500 text-white flex items-center justify-center">
            M
          </div>

          <div>
            <p className="font-semibold">
              Mayra
            </p>
            <p className="text-xs text-gray-500">
              Front-End Lead
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}