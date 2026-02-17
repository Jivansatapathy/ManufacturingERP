import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Factory,
  Package,
  ShoppingCart,
  CheckSquare,
  Wrench,
  Truck,
  Users,
  Brain,
  DollarSign,
  Settings,
  HelpCircle,
  ChevronLeft,
  ArrowRight
} from 'lucide-react'
import './Sidebar.css'

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-container">
          <div className="logo-icon">M</div>
          <div className="logo-text">
            <h1>BevFlow</h1>
            <p>ERP System</p>
          </div>
        </div>
        <button className="collapse-btn">
          <ChevronLeft size={20} />
        </button>
      </div>

      <nav className="sidebar-nav">
        <NavLink
          to="/admin"
          end
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/admin/production"
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <Factory size={20} />
          <span>Production</span>
          <span className="badge badge-orange">3</span>
        </NavLink>

        <NavLink to="/admin/inventory" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Package size={20} />
          <span>Inventory</span>
        </NavLink>

        <NavLink to="/admin/procurement" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <ShoppingCart size={20} />
          <span>Procurement</span>
        </NavLink>

        <NavLink to="/admin/quality" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <CheckSquare size={20} />
          <span>Quality Control</span>
          <span className="badge badge-green">2</span>
        </NavLink>

        <NavLink to="/admin/maintenance" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Wrench size={20} />
          <span>Maintenance</span>
        </NavLink>

        <NavLink to="/admin/logistics" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Truck size={20} />
          <span>Logistics</span>
        </NavLink>

        <NavLink to="/admin/workforce" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Users size={20} />
          <span>Workforce</span>
        </NavLink>

        <NavLink to="/admin/ai" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Brain size={20} />
          <span>AI & Automation</span>
        </NavLink>

        <NavLink to="/admin/finance" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <DollarSign size={20} />
          <span>Finance</span>
        </NavLink>

        <NavLink
          to="/admin/settings"
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>

        <NavLink to="/admin/help" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <HelpCircle size={20} />
          <span>Help & Support</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <button className="pms-login-btn">
          <span>Login to PMS</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
