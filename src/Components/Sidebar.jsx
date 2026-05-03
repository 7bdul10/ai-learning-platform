import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/dashboard", icon: "🏠" },
    { name: "Enter Marks", path: "/marks", icon: "✏️" },
    { name: "Learning", path: "/learning", icon: "📚" },
    { name: "Analytics", path: "/analytics", icon: "📊" },
    { name: "Admin", path: "/admin", icon: "⚙️" },
  ];

  return (
    <div
      className={`h-full bg-white border-r shadow-sm flex flex-col justify-between transition-all duration-300
      ${collapsed ? "w-20" : "w-64"}`}
    >

      {/* TOP */}
      <div>

        {/* BRAND + TOGGLE */}
        <div className="flex items-center justify-between p-4">

          {!collapsed && (
            <h1 className="text-xl font-bold text-blue-600">
              AI Learn
            </h1>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-gray-500 hover:text-black text-lg"
          >
            {collapsed ? "➡️" : "⬅️"}
          </button>

        </div>

        {/* MENU */}
        <div className="mt-2 space-y-1 px-2">

          {menu.map((item, i) => {
            const active = location.pathname === item.path;

            return (
              <button
                key={i}
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-3 w-full px-3 py-2 rounded-xl transition relative
                ${
                  active
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >

                <span className="text-lg">{item.icon}</span>

                {!collapsed && (
                  <span className="font-medium text-sm">
                    {item.name}
                  </span>
                )}

                {/* ACTIVE INDICATOR BAR */}
                {active && (
                  <span className="absolute left-0 top-2 bottom-2 w-1 bg-blue-300 rounded-full"></span>
                )}

              </button>
            );
          })}

        </div>
      </div>

      {/* BOTTOM USER CARD */}
      <div className="p-3 border-t">

        {!collapsed ? (
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-3 rounded-xl shadow-md">
            <p className="text-sm font-semibold">Upgrade Plan</p>
            <p className="text-xs opacity-80">
              Unlock AI insights
            </p>
          </div>
        ) : (
          <div className="text-center text-xs text-gray-500">
            🚀
          </div>
        )}

      </div>

    </div>
  );
}