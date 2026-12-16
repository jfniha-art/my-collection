import { useParams, Link } from 'react-router-dom'
import { items } from '../data/items.js'

function ItemDetails() {
  const { id } = useParams()

  // useParams gives text, so convert it to a number before comparing
  const item = items.find((movie) => movie.id === Number(id))

  // Handle a bad id such as /items/999
  if (!item) {
    return (
      <section className="panel">
        <h1>Movie not found</h1>
        <p>There is no movie with the id "{id}".</p>
        <Link to="/items" className="button">Back to list</Link>
      </section>
    )
  }

  return (
    <section className="panel">
      <h1>{item.name}</h1>
      <p><strong>ID:</strong> {item.id}</p>
      <p><strong>Category:</strong> {item.category}</p>
      <p><strong>Year:</strong> {item.year}</p>
      <p><strong>Rating:</strong> {item.rating.toFixed(1)} / 10</p>
      <Link to="/items" className="button">Back to list</Link>
    </section>
  )
}

export default ItemDetails
