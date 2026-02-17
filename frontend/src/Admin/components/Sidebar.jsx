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
        <NavLink to="/admin/production" className={({ isActive }) => 
          `nav-item ${isActive ? 'active' : ''}`
        }>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/admin/production" className={({ isActive }) => 
          `nav-item ${isActive ? 'active' : ''}`
        }>
          <Factory size={20} />
          <span>Production</span>
          <span className="badge badge-orange">3</span>
        </NavLink>

        <NavLink to="#" className="nav-item">
          <Package size={20} />
          <span>Inventory</span>
        </NavLink>

        <NavLink to="#" className="nav-item">
          <ShoppingCart size={20} />
          <span>Procurement</span>
        </NavLink>

        <NavLink to="#" className="nav-item">
          <CheckSquare size={20} />
          <span>Quality Control</span>
          <span className="badge badge-green">2</span>
        </NavLink>

        <NavLink to="#" className="nav-item">
          <Wrench size={20} />
          <span>Maintenance</span>
        </NavLink>

        <NavLink to="#" className="nav-item">
          <Truck size={20} />
          <span>Logistics</span>
        </NavLink>

        <NavLink to="#" className="nav-item">
          <Users size={20} />
          <span>Workforce</span>
        </NavLink>

        <NavLink to="#" className="nav-item">
          <Brain size={20} />
          <span>AI & Automation</span>
        </NavLink>

        <NavLink to="#" className="nav-item">
          <DollarSign size={20} />
          <span>Finance</span>
        </NavLink>

        <NavLink to="#" className="nav-item">
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>

        <NavLink to="#" className="nav-item">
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
