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
        <button className="nav-item active" type="button">
          <LayoutDashboard size={18} />
          Dashboard
        </button>

        <button className="nav-item" type="button">
          <List size={18} />
          Transactions
        </button>

        <button className="nav-item" type="button">
          <ChartColumn size={18} />
          Reports
        </button>
      </nav>

      <button className="settings-button" type="button" aria-label="Settings">
        <Settings size={20} />
      </button>
    </header>
  );
}

export default DashboardHeader;