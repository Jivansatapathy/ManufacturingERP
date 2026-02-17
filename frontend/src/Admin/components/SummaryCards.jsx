import './SummaryCards.css'

function SummaryCards() {
  const cards = [
    {
      title: 'Active Orders',
      value: '0',
      subtitle: 'Current live batches'
    },
    {
      title: 'Completed Today',
      value: '0',
      subtitle: 'Finished batches'
    },
    {
      title: 'Total Capacity',
      value: '100%',
      subtitle: 'Based on 4 lines'
    },
    {
      title: 'Material Status',
      value: 'Optimal',
      subtitle: 'Stock checks passed'
    }
  ]

  return (
    <div className="summary-cards-container">
      {cards.map((card, index) => (
        <div key={index} className="summary-card">
          <div className="card-content">
            <h3 className="card-title">{card.title}</h3>
            <p className="card-value">{card.value}</p>
            <p className="card-subtitle">{card.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default SummaryCards
