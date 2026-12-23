
"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import ProductTable from "@/components/ProductTable";
import { useDebounce } from "@/utils/useDebounce";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isThemeLoaded, setIsThemeLoaded] = useState(false);

  // ایجاد مقدار تأخیردار برای جست‌وجو
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // خواندن حالت ذخیره‌شده هنگام باز شدن صفحه
  useEffect(() => {
    const savedTheme = localStorage.getItem("darkMode");

    if (savedTheme !== null) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsDarkMode(savedTheme === "true");
    }

    setIsThemeLoaded(true);
  }, []);

  // ذخیره حالت انتخاب‌شده در LocalStorage
  useEffect(() => {
    if (isThemeLoaded) {
      localStorage.setItem("darkMode", String(isDarkMode));
    }
  }, [isDarkMode, isThemeLoaded]);

  return (
    <main
      className={`flex min-h-screen flex-col md:flex-row ${
        isDarkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-gray-900"
      }`}
    >
      <Sidebar />

      <div className="flex-1">
        <Header
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
        />

        <section className="p-4 md:p-8">
          <h1
            className={`text-3xl font-bold ${
              isDarkMode ? "text-white" : "text-gray-800"
            }`}
          >
            Product Management
          </h1>

          <p
            className={`mt-2 ${
              isDarkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Manage your products easily.
          </p>

          <ProductTable
            searchTerm={debouncedSearchTerm}
            isDarkMode={isDarkMode}
          />
        </section>
      </div>
    </main>
  );
}
