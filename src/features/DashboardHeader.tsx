import { NavLink } from "react-router-dom";
import { useState } from "react";
import {
  Wallet,
  LayoutDashboard,
  List,
  ChartColumn,
  Settings,
  UserRound,
  Palette,
  Coins,
  Download,
  Upload,
  Bell,
  Info,
} from "lucide-react";

function DashboardHeader() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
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
      <div className="settings-container">
        <button
          className="settings-button"
          onClick={() => setIsSettingsOpen(!isSettingsOpen)}
        >
          <Settings size={18} />
          Settings
        </button>

        {isSettingsOpen && (
          <div className="settings-dropdown">

            <p className="dropdown-heading">Preferences</p>

            <button><UserRound size={16} /> Profile</button>
            <button><Palette size={16} /> Appearance</button>
            <button><Coins size={16} /> Currency</button>

            <div className="dropdown-divider" />

            <p className="dropdown-heading">Data Management</p>

            <button><Download size={16} /> Export Transactions</button>
            <button><Upload size={16} /> Import Transactions</button>

            <div className="dropdown-divider" />

            <p className="dropdown-heading">Other</p>

            <button><Bell size={16} /> Notifications</button>
            <button><Info size={16} /> About</button>

          </div>
        )}
      </div>


    </header>
  );
}

export default DashboardHeader;