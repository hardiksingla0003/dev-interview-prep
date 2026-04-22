import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";
import toast from "react-hot-toast";
import { getProgress } from "../api/progressApi";

const Settings = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [name, setName] = useState(
    () => localStorage.getItem("prep_name") || "",
  );
  const [notifications, setNotifications] = useState(
    () => localStorage.getItem("prep_notifications") !== "false",
  );
  const progress = getProgress();

  useEffect(() => {
    document.title = "Settings | Interview Prep";
  }, []);

  const handleSaveName = () => {
    if (!name.trim()) {
      toast.error("Name cannot be empty.");
      return;
    }
    localStorage.setItem("prep_name", name.trim());
    toast.success("Profile updated!");
  };

  const handleNotifications = () => {
    const updated = !notifications;
    setNotifications(updated);
    localStorage.setItem("prep_notifications", updated);
  };

  const handleResetData = () => {
    if (
      !confirm(
        "This will delete ALL your questions, companies, and progress. Are you sure?",
      )
    )
      return;
    localStorage.removeItem("interview_companies");
    localStorage.removeItem("interview_progress");
    localStorage.removeItem("interview_questions");
    toast.success("All data reset. Refresh to see defaults.");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow space-y-4">
        <h2 className="text-lg font-medium">Profile</h2>
        <div>
          <label className="text-sm font-medium block mb-1">Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <button
          onClick={handleSaveName}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg cursor-pointer transition"
        >
          Save Changes
        </button>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow space-y-4">
        <h2 className="text-lg font-medium">Preferences</h2>
        <div className="flex justify-between items-center py-3 border-b border-gray-200 dark:border-gray-700">
          <span>Dark Mode</span>
          <button
            onClick={toggleTheme}
            className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 cursor-pointer transition dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600 text-sm"
          >
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>
        <div className="flex justify-between items-center">
          <span>Email Notifications</span>
          <input
            type="checkbox"
            checked={notifications}
            onChange={handleNotifications}
            className="w-4 h-4 cursor-pointer"
          />
        </div>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow space-y-4">
        <h2 className="text-lg font-medium">Your Stats</h2>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <p className="text-2xl font-bold text-indigo-600">
              {progress.streak || 0}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Day Streak
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <p className="text-2xl font-bold text-green-600">
              {progress.quizHistory?.length || 0}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Quiz Sessions
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <p className="text-2xl font-bold text-yellow-600">
              {progress.lastStudied || "—"}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Last Studied
            </p>
          </div>
        </div>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow space-y-4 border border-red-200 dark:border-red-900">
        <h2 className="text-lg font-medium text-red-600">Danger Zone</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Reset all your data including questions, companies, and progress. This
          cannot be undone.
        </p>
        <button
          onClick={handleResetData}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg cursor-pointer transition text-sm"
        >
          Reset All Data
        </button>
      </div>
    </div>
  );
};

export default Settings;
