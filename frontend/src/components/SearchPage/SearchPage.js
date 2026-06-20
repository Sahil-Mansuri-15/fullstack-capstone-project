import { useState } from 'react';
import { Link } from 'react-router-dom';
import { urlConfig } from '../../config.js';

const CATEGORIES = ['', 'Furniture', 'Electronics', 'Clothing', 'Kitchen', 'Books', 'Toys', 'Home Decor', 'Sports'];
const CONDITIONS = ['', 'New', 'Like New', 'Used'];

function SearchPage() {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [condition, setCondition] = useState('');
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSearched(true);

    const params = new URLSearchParams();
    if (name) params.set('name', name);
    if (category) params.set('category', category);
    if (condition) params.set('condition', condition);

    try {
      const response = await fetch(`${urlConfig.backendUrl}/api/search?${params.toString()}`);
      const data = await response.json();
      setResults(data);
    } catch (e) {
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 56 }}>
      <span className="eyebrow">Find something specific</span>
      <h2>Search listings</h2>

      <form onSubmit={handleSearch} className="chip-row" style={{ alignItems: 'flex-end', gap: 14 }}>
        <div className="field" style={{ minWidth: 200, marginBottom: 0 }}>
          <label htmlFor="name">Keyword</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. chair" />
        </div>
        <div className="field" style={{ minWidth: 180, marginBottom: 0 }}>
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ width: '100%', padding: 11, borderRadius: 6, border: '1px solid var(--gl-line)', background: 'var(--gl-bg)' }}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c || 'Any category'}
              </option>
            ))}
          </select>
        </div>
        <div className="field" style={{ minWidth: 160, marginBottom: 0 }}>
          <label htmlFor="condition">Condition</label>
          <select
            id="condition"
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            style={{ width: '100%', padding: 11, borderRadius: 6, border: '1px solid var(--gl-line)', background: 'var(--gl-bg)' }}
          >
            {CONDITIONS.map((c) => (
              <option key={c} value={c}>
                {c || 'Any condition'}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn btn-primary">
          Search
        </button>
      </form>

      {loading && <p style={{ marginTop: 24 }}>Searching…</p>}

      {!loading && searched && results.length === 0 && (
        <div className="empty-state">
          <h3>No matches</h3>
          <p>Try a broader keyword or clear a filter.</p>
        </div>
      )}

      <div className="grid">
        {results.map((gift) => (
          <Link to={`/details/${gift.id}`} key={gift.id} className="tag-card">
            <span className="eyebrow">
              <span>{gift.category}</span>
              <span>#{gift.id}</span>
            </span>
            <h3>{gift.name}</h3>
            <p>{gift.description}</p>
            <div className="meta">
              <span className={`badge ${gift.condition === 'Used' ? 'condition-used' : ''}`}>
                {gift.condition}
              </span>
              <span className="eyebrow">{gift.gifter}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default SearchPage;
