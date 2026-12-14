import { NavLink } from "react-router-dom";
import {
  Wallet,
  LayoutDashboard,
  List,
  ChartColumn,
  Settings,
} from "lucide-react";

function DashboardHeader() {
  return (
    <header className="dashboard-header">
      <div className="brand">
        <div className="brand-icon">
          <Wallet size={24} />
        </div>
        <h1>Expense Tracker</h1>
      </div>

      <nav className="desktop-nav">
        <NavLink to="/" className={({ isActive }) =>
          isActive ? "nav-item active" : "nav-item"}>
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink
          to="/transactions"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          } >
          <List size={18} />
          Transactions
        </NavLink>
        <NavLink
          to="/reports"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }>
          <ChartColumn size={18} />
          Reports
        </NavLink>
      </nav>

      <button className="settings-button" type="button" aria-label="Settings">
        <Settings size={20} />
      </button>
    </header>
  );
}

export default DashboardHeader;