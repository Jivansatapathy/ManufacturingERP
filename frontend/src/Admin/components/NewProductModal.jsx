import { useState } from 'react'
import { X } from 'lucide-react'
import './Modal.css'

function NewProductModal({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    productName: '',
    productCode: '',
    description: '',
    category: '',
    unitPrice: '',
    unitOfMeasure: 'units'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.productName && formData.productCode) {
      onSave(formData)
      // Reset form
      setFormData({
        productName: '',
        productCode: '',
        description: '',
        category: '',
        unitPrice: '',
        unitOfMeasure: 'units'
      })
      onClose()
    } else {
      alert('Please fill in all required fields')
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create New Product</h2>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="productName">Product Name *</label>
              <input
                type="text"
                id="productName"
                name="productName"
                value={formData.productName}
                onChange={handleChange}
                placeholder="Enter product name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="productCode">Product Code *</label>
              <input
                type="text"
                id="productCode"
                name="productCode"
                value={formData.productCode}
                onChange={handleChange}
                placeholder="Enter product code"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter product description"
              rows="3"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <input
                type="text"
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="Enter category"
              />
            </div>

            <div className="form-group">
              <label htmlFor="unitOfMeasure">Unit of Measure</label>
              <select
                id="unitOfMeasure"
                name="unitOfMeasure"
                value={formData.unitOfMeasure}
                onChange={handleChange}
              >
                <option value="units">Units</option>
                <option value="liters">Liters</option>
                <option value="kilograms">Kilograms</option>
                <option value="cases">Cases</option>
                <option value="bottles">Bottles</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="unitPrice">Unit Price</label>
            <input
              type="number"
              id="unitPrice"
              name="unitPrice"
              value={formData.unitPrice}
              onChange={handleChange}
              placeholder="Enter unit price"
              min="0"
              step="0.01"
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Create Product
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default NewProductModal
