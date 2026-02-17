import { Outlet } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import './AdminLayout.css'

function AdminLayout() {
  console.log('AdminLayout component rendering...')
  
  return (
    <div className="admin-layout">
      <Sidebar />
      <main className="admin-main-content">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
