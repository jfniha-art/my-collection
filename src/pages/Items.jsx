import { useState } from 'react'
import ItemCard from '../components/ItemCard.jsx'
import { items } from '../data/items.js'

function Items() {
  // The search text is state owned by this page
  const [search, setSearch] = useState('')

  // Keep movies whose name or category contains the search text
  const text = search.trim().toLowerCase()
  const filtered = items.filter(
    (item) =>
      item.name.toLowerCase().includes(text) ||
      item.category.toLowerCase().includes(text),
  )

  return (
    <section>
      <h1>Movies</h1>
      <input
        type="search"
        className="search"
        placeholder="Search by name or category"
        aria-label="Search movies"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p>Showing {filtered.length} of {items.length}</p>

      {filtered.length === 0 ? (
        <p className="message">Nothing found. Try another word.</p>
      ) : (
        <div className="grid">
          {filtered.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Items
