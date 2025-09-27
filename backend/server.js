const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { sequelize } = require('./models');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = process.env.SERVER_PORT || process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/books', bookRoutes);

app.get('/api/health', (req, res) => {
  res.json({ 
    message: 'Book Management API is running!',
    timestamp: new Date().toISOString()
  });
});

app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Route not found' 
  });
});

app.use((error, req, res, next) => {
  console.error('Server Error:', error);
  res.status(500).json({ 
    error: 'Internal server error',
    message: error.message 
  });
});

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established successfully.');

    await sequelize.sync();

    app.listen(PORT, () => {
    });
  } catch (error) {
    console.error('Unable to start server:', error);
    process.exit(1);
  }
};

process.on('SIGINT', async () => {
  await sequelize.close();
  process.exit(0);
});

startServer();