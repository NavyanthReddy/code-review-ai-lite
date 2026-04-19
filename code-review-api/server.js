const express = require('express')
const cors = require('cors')
const app = express()

app.use(cors())

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000/')
})