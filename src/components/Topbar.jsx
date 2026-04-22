import { Menu } from "lucide-react";
import { useCallback, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Topbar = ({ setCollapsed, setIsOpen }) => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const handleCollapseToggle = useCallback(() => {
    setCollapsed((prev) => !prev);
  }, [setCollapsed]);
  return (
    <div className="h-14 bg-white dark:bg-gray-800 shadow flex items-center justify-between px-6 text-gray-800 dark:text-gray-200">
      <button
        className="md:hidden cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        <Menu size={22} />
      </button>
      <button
        className="hidden md:block cursor-pointer"
        onClick={handleCollapseToggle}
      >
        <Menu size={22} />
      </button>
      <div className="flex items-center gap-4">
        <button
          onClick={toggleTheme}
          className="border px-3 py-1 rounded-lg cursor-pointer dark:border-gray-600 text-sm"
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>
        <span className="text-sm font-medium hidden sm:block">
          Interview Prep Board
        </span>
      </div>
    </div>
  );
};

export default Topbar;
