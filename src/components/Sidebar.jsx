import {
  LayoutDashboard,
  BookOpen,
  Brain,
  Building2,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const Sidebar = ({ collapsed, isOpen, setIsOpen }) => {
  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Questions", path: "/questions", icon: BookOpen },
    { name: "Quiz", path: "/quiz", icon: Brain },
    { name: "Companies", path: "/companies", icon: Building2 },
    { name: "Settings", path: "/settings", icon: Settings },
  ];
  return (
    <div
      className={`fixed md:static top-0 left-0 z-40 h-full flex flex-col bg-gray-900 dark:bg-gray-950 text-white p-4 transition-all duration-300 
      ${collapsed ? "md:w-20" : "md:w-64"} 
      ${isOpen ? "translate-x-0 w-64" : "-translate-x-full md:translate-x-0"}`}
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-sm font-bold shrink-0">
          IP
        </div>
        {!collapsed && <h1 className="text-lg font-bold">Interview Prep</h1>}
      </div>
      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              title={collapsed ? item.name : ""}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 p-2.5 rounded-lg transition ${isActive ? "bg-indigo-600" : "hover:bg-gray-800 dark:hover:bg-gray-700"}`
              }
            >
              <Icon size={20} className="shrink-0" />
              {!collapsed && (
                <span className="text-sm font-medium"> {item.name}</span>
              )}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
