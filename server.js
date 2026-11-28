require('dotenv').config();
const path = require('path');
const express = require('express');
const connectDB = require('./config/db');
const noteRoutes = require('./routes/noteRoutes');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // serves the frontend
app.use('/api/notes', noteRoutes);

app.use('/api', (req, res) => res.status(404).json({ message: 'Route not found' }));

const PORT = process.env.PORT || 3000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
});
