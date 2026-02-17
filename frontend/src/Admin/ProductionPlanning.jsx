import { useState } from 'react'
import { Search, Sun, Bell, ChevronLeft, ChevronRight, Calendar, Filter, Box, Plus } from 'lucide-react'
import ProductionSchedule from './components/ProductionSchedule'
import SummaryCards from './components/SummaryCards'
import NewBatchModal from './components/NewBatchModal'
import NewProductModal from './components/NewProductModal'
import './ProductionPlanning.css'

function ProductionPlanning() {
  console.log('ProductionPlanning component rendering...')
  const [currentDate, setCurrentDate] = useState(new Date('2026-02-16'))
  const [isBatchModalOpen, setIsBatchModalOpen] = useState(false)
  const [isProductModalOpen, setIsProductModalOpen] = useState(false)
  const [batches, setBatches] = useState([])
  const [products, setProducts] = useState([])

  const formatDate = (date) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                   'July', 'August', 'September', 'October', 'November', 'December']
    return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`
  }

  const navigateDate = (direction) => {
    const newDate = new Date(currentDate)
    newDate.setDate(newDate.getDate() + direction)
    setCurrentDate(newDate)
  }

  const handleSaveBatch = (batchData) => {
    const newBatch = {
      ...batchData,
      id: Date.now(),
      createdAt: new Date().toISOString()
    }
    setBatches(prev => [...prev, newBatch])
    console.log('New batch created:', newBatch)
    alert(`Batch "${batchData.batchId}" created successfully!`)
  }

  const handleSaveProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: Date.now(),
      createdAt: new Date().toISOString()
    }
    setProducts(prev => [...prev, newProduct])
    console.log('New product created:', newProduct)
    alert(`Product "${productData.productName}" created successfully!`)
  }

  return (
    <div className="production-planning">
      <div className="production-header">
        <div className="header-content">
          <div>
            <h1>Production Planning</h1>
            <p>Schedule and monitor production batches</p>
          </div>
          <div className="header-actions">
            <button className="icon-btn">
              <Search size={20} />
            </button>
            <button className="icon-btn">
              <Sun size={20} />
            </button>
            <button className="icon-btn notification-btn">
              <Bell size={20} />
              <span className="notification-badge">5</span>
            </button>
          </div>
        </div>
      </div>

      <div className="production-controls">
        <div className="date-navigation">
          <button className="nav-btn" onClick={() => navigateDate(-1)}>
            <ChevronLeft size={20} />
          </button>
          <button className="date-btn">
            <Calendar size={18} />
            <span>{formatDate(currentDate)}</span>
          </button>
          <button className="nav-btn" onClick={() => navigateDate(1)}>
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="action-buttons">
          <button className="action-btn secondary">
            <Filter size={18} />
            <span>Filter</span>
          </button>
          <button 
            className="action-btn secondary"
            onClick={() => setIsProductModalOpen(true)}
          >
            <Box size={18} />
            <span>New Product</span>
          </button>
          <button 
            className="action-btn primary"
            onClick={() => setIsBatchModalOpen(true)}
          >
            <Plus size={18} />
            <span>New Batch</span>
          </button>
        </div>
      </div>

      <div className="production-content">
        <ProductionSchedule />
        <SummaryCards />
      </div>

      <NewBatchModal
        isOpen={isBatchModalOpen}
        onClose={() => setIsBatchModalOpen(false)}
        onSave={handleSaveBatch}
      />

      <NewProductModal
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        onSave={handleSaveProduct}
      />
    </div>
  )
}

export default ProductionPlanning
