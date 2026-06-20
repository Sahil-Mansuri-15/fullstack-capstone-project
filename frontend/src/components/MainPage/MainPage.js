import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { urlConfig } from '../../config.js';

const CATEGORIES = [
  'All',
  'Furniture',
  'Electronics',
  'Clothing',
  'Kitchen',
  'Books',
  'Toys',
  'Home Decor',
  'Sports',
];

function MainPage() {
  const [gifts, setGifts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchGifts = async () => {
      try {
        const response = await fetch(`${urlConfig.backendUrl}/api/gifts`);
        if (!response.ok) throw new Error('Could not load gifts');
        const data = await response.json();
        setGifts(data);
      } catch (e) {
        setError('Could not reach the GiftLink server. Is the backend running?');
      } finally {
        setLoading(false);
      }
    };
    fetchGifts();
  }, []);

  const visibleGifts =
    activeCategory === 'All' ? gifts : gifts.filter((g) => g.category === activeCategory);

  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <div>
            <span className="eyebrow">A community swap board</span>
            <h1>Give it a second life, not a landfill.</h1>
            <p className="tagline">
              GiftLink connects people giving away household items they no longer need with
              neighbors who'd rather reuse than buy new.
            </p>
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary">
                Get Started
              </Link>
              <Link to="/search" className="btn btn-outline">
                Browse items
              </Link>
            </div>
          </div>
          <div className="hero-tag" aria-hidden="true">
            <div className="hero-art">
              <span className="eyebrow">Tag #{gifts[0]?.id || '01'}</span>
              <h3 style={{ margin: 0 }}>{gifts[0]?.name || 'Wooden Bookshelf'}</h3>
              <p style={{ margin: 0, color: 'var(--gl-ink-soft)', fontSize: '0.9rem' }}>
                {gifts[0]?.description || 'Sturdy and ready for a new home.'}
              </p>
              <div className="hero-stat">
                <span>Listings live</span>
                <span>{gifts.length || '—'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="chip-row">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`chip ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading && <p>Loading gifts…</p>}
        {error && <p className="alert alert-error">{error}</p>}

        {!loading && !error && visibleGifts.length === 0 && (
          <div className="empty-state">
            <h3>No items here yet</h3>
            <p>Try a different category, or be the first to list something.</p>
          </div>
        )}

        <div className="grid">
          {visibleGifts.map((gift) => (
            <Link to={`/details/${gift.id}`} key={gift.id} className="tag-card">
              <span className="eyebrow">
                <span>{gift.category}</span>
                <span>#{gift.id}</span>
              </span>
              <h3>{gift.name}</h3>
              <p>{gift.description}</p>
              <div className="meta">
                <span
                  className={`badge ${gift.condition === 'Used' ? 'condition-used' : ''}`}
                >
                  {gift.condition}
                </span>
                <span className="eyebrow">{gift.gifter}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

export default MainPage;
