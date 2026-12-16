import { Link } from 'react-router-dom'
import { items } from '../data/items.js'

function Home() {
  return (
    <section className="hero">
      <h1>Welcome to my favourite movies</h1>
      {/* The number comes from the data, so it updates by itself */}
      <p>There are {items.length} movies in this collection.</p>
      <Link to="/items" className="button">Browse movies</Link>
    </section>
  )
}

export default Home
