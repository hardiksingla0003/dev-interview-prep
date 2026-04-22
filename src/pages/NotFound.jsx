import { useEffect } from "react";
import { NavLink } from "react-router-dom";

const NotFound = () => {
  useEffect(() => {
    document.title = "404 | Interview Prep";
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-8xl font-bold mb-3">404</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-5">Page not found</p>
      <NavLink
        to="/dashboard"
        className="px-4 py-2 bg-indigo-600 rounded-lg text-white hover:bg-indigo-700 transition"
      >
        Go to Dashboard
      </NavLink>
    </div>
  );
};

export default NotFound;
