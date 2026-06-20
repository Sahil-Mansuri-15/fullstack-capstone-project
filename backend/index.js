const app = require('./app');

const PORT = process.env.PORT || 3060;

app.listen(PORT, () => {
  console.log(`GiftLink backend listening on port ${PORT}`);
});
