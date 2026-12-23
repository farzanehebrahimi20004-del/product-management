
"use client";

export default function Header({
  searchTerm,
  setSearchTerm,
  isDarkMode,
  setIsDarkMode,
}: {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  isDarkMode: boolean;
  setIsDarkMode: (value: boolean) => void;
}) {
  return (
    <header
      className={`flex flex-col gap-4 p-4 shadow-sm sm:p-6 md:flex-row md:items-center md:justify-between ${
        isDarkMode
          ? "bg-gray-800 text-white"
          : "bg-white text-gray-800"
      }`}
    >
      <h1 className="text-2xl font-bold">
        Dashboard
      </h1>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {/* جست‌وجوی محصولات */}
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className={`w-full rounded-lg border px-4 py-2 outline-none focus:border-blue-500 sm:w-64 ${
            isDarkMode
              ? "border-gray-600 bg-gray-700 text-white placeholder:text-gray-400"
              : "border-gray-300 bg-white text-gray-800 placeholder:text-gray-400"
          }`}
        />

        <div className="flex items-center justify-between gap-4">
          {/* تغییر حالت تاریک و روشن */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`rounded-lg px-4 py-2 transition ${
              isDarkMode
                ? "bg-gray-700 text-yellow-300 hover:bg-gray-600"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            {isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>

          {/* حساب کاربری */}
          <div
            className={`font-medium ${
              isDarkMode ? "text-gray-200" : "text-gray-700"
            }`}
          >
            Admin
          </div>
        </div>
      </div>
    </header>
  );
}
