import { Link } from 'react-router-dom'

// Receives one movie as a prop
function ItemCard({ item }) {
  return (
    <Link to={`/items/${item.id}`} className="card">
      <h2>{item.name}</h2>
      <p>{item.category}</p>
      <p className="stub">
        <span>{item.year}</span>
        <span>★ {item.rating.toFixed(1)}</span>
      </p>
    </Link>
  )
}

export default ItemCard
