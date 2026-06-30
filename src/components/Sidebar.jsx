import { NavLink } from "react-router-dom";
import {
  LuLayoutDashboard,
  LuPackage,
  LuCirclePlus,
  LuChartBar,
  LuChartColumn,
  LuSettings,
  LuLogOut,
  LuX,
  LuBoxes,
} from "react-icons/lu";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LuLayoutDashboard },
  { to: "/products", label: "Products", icon: LuPackage },
  { to: "/products/add", label: "Add Product", icon: LuCirclePlus },
  { to: "/reports", label: "Reports", icon: LuChartBar },
  { to: "/analytics", label: "Analytics", icon: LuChartColumn },
  { to: "/settings", label: "Settings", icon: LuSettings },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { logout } = useAuth();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-dvh w-[min(18rem,85vw)] flex-col transform bg-sidebar text-slate-200 shadow-2xl transition-transform duration-300 ease-in-out lg:translate-x-0 lg:fixed lg:z-40 lg:h-screen lg:w-64 lg:shadow-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600">
              <LuBoxes className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              StockFlow
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <LuX className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex min-h-0 flex-1 flex-col justify-between overflow-y-auto px-3 py-4 lg:h-[calc(100vh-4rem)]">
          <ul className="space-y-1.5">
            {navItems.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === "/dashboard" || to === "/products"}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition-all duration-150 ${
                      isActive
                        ? "bg-brand-600 text-white shadow-sm ring-1 ring-white/10"
                        : "text-slate-300 hover:bg-sidebar-hover hover:text-white"
                    }`
                  }
                >
                  <Icon className="h-[18px] w-[18px] shrink-0" />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <button
            onClick={logout}
            className="flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-300 transition-colors duration-150 hover:bg-red-600/20 hover:text-red-400"
          >
            <LuLogOut className="h-[18px] w-[18px]" />
            Logout
          </button>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
