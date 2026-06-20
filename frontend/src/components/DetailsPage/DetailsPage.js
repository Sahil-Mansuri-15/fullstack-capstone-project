import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { urlConfig } from '../../config.js';

function DetailsPage() {
  const { id } = useParams();
  const [gift, setGift] = useState(null);
  const [comment, setComment] = useState('');
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchGift = async () => {
      try {
        const response = await fetch(`${urlConfig.backendUrl}/api/gifts/${id}`);
        if (!response.ok) throw new Error('not found');
        const data = await response.json();
        setGift(data);
      } catch (e) {
        setError('Could not load this item.');
      }
    };
    fetchGift();
  }, [id]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setPosting(true);

    try {
      let sentiment = 'neutral';
      try {
        const sentimentRes = await fetch(`${urlConfig.sentimentUrl}/sentiment`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ comment }),
        });
        if (sentimentRes.ok) {
          const sentimentData = await sentimentRes.json();
          sentiment = sentimentData.sentiment;
        }
      } catch (e) {
        // sentiment service optional at this stage; comment still gets saved
      }

      await fetch(`${urlConfig.backendUrl}/api/gifts/${id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ comment }),
      });

      setGift((prev) => ({
        ...prev,
        comments: [...(prev.comments || []), { comment, sentiment, date: new Date() }],
      }));
      setComment('');
    } catch (e) {
      setError('Could not post your comment.');
    } finally {
      setPosting(false);
    }
  };

  if (error) return <div className="detail-shell alert alert-error">{error}</div>;
  if (!gift) return <div className="detail-shell">Loading…</div>;

  return (
    <div className="detail-shell">
      <div className="detail-card">
        <span className="eyebrow">
          {gift.category} · Tag #{gift.id}
        </span>
        <h2>{gift.name}</h2>
        <p className="tagline">{gift.description}</p>
        <span className="badge">{gift.condition}</span>

        <div className="comment-list">
          <h3 style={{ fontSize: '1.1rem' }}>Comments</h3>
          {(gift.comments || []).length === 0 && <p>No comments yet — be the first.</p>}
          {(gift.comments || []).map((c, idx) => (
            <div className="comment-item" key={idx}>
              <p style={{ margin: 0 }}>{c.comment}</p>
              {c.sentiment && <span className="sentiment">{c.sentiment}</span>}
            </div>
          ))}

          <form onSubmit={handleAddComment} style={{ marginTop: 16 }}>
            <div className="field">
              <label htmlFor="comment">Add a comment</label>
              <textarea
                id="comment"
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={posting}>
              {posting ? 'Posting…' : 'Post comment'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default DetailsPage;
