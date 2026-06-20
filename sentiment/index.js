const express = require('express');
const cors = require('cors');
// Task 8: imports the natural npm package
const natural = require('natural');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const analyzer = new natural.SentimentAnalyzer('English', natural.PorterStemmer, 'afinn');
const tokenizer = new natural.WordTokenizer();

// POST /sentiment - analyze sentiment of a comment string
app.post('/sentiment', (req, res) => {
  const { comment } = req.body;
  if (!comment || typeof comment !== 'string') {
    return res.status(400).json({ error: 'A "comment" string is required' });
  }

  const tokens = tokenizer.tokenize(comment);
  const score = analyzer.getSentiment(tokens);

  let sentiment = 'neutral';
  if (score > 0.2) sentiment = 'positive';
  else if (score < -0.2) sentiment = 'negative';

  res.json({ comment, score, sentiment });
});

const PORT = process.env.SENTIMENT_PORT || 3070;

if (require.main === module) {
  app.listen(PORT, () => console.log(`Sentiment service listening on port ${PORT}`));
}

module.exports = app;
