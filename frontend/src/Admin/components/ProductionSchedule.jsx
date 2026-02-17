import './ProductionSchedule.css'

function ProductionSchedule() {
  const lines = ['Line A', 'Line B', 'Line C', 'Line D']
  const hours = Array.from({ length: 24 }, (_, i) => 
    String(i).padStart(2, '0') + ':00'
  )

  return (
    <div className="production-schedule-card">
      <div className="schedule-header">
        <h2>Production Schedule</h2>
        <div className="schedule-legend">
          <div className="legend-item">
            <div className="legend-dot scheduled"></div>
            <span>Scheduled</span>
          </div>
          <div className="legend-item">
            <div className="legend-dot running"></div>
            <span>Running</span>
          </div>
          <div className="legend-item">
            <div className="legend-dot completed"></div>
            <span>Completed</span>
          </div>
        </div>
      </div>

      <div className="schedule-grid-container">
        <div className="schedule-grid">
          <div className="grid-header">
            <div className="header-cell lines-header">Lines</div>
            {hours.map((hour, index) => (
              <div key={index} className="header-cell time-header">
                {hour}
              </div>
            ))}
          </div>

          {lines.map((line, lineIndex) => (
            <div key={lineIndex} className="grid-row">
              <div className="row-label">{line}</div>
              <div className="row-cells">
                {hours.map((hour, hourIndex) => (
                  <div
                    key={hourIndex}
                    className="grid-cell"
                    data-line={lineIndex}
                    data-hour={hourIndex}
                  >
                    {/* Production batches would be rendered here */}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductionSchedule
