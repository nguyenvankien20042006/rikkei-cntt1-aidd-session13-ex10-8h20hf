const express = require('express');
const app = express();

app.use(express.json());

const rooms = [
  { id: 1, name: 'Deluxe Room', capacity: 2 },
  { id: 2, name: 'Family Suite', capacity: 4 },
  { id: 3, name: 'Single Room', capacity: 1 }
];

app.get('/api/rooms', (req, res) => {
  const { capacity } = req.query;
  if (capacity !== undefined) {
    const capNum = parseInt(capacity, 10);
    if (isNaN(capNum) || capNum <= 0) {
      return res.status(400).json({ error: 'Invalid capacity parameter' });
    }
    const filtered = rooms.filter(r => r.capacity >= capNum);
    return res.json(filtered);
  }
  res.json(rooms);
});

const PORT = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;
