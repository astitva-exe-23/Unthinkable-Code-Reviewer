const express = require('express');
const cors = require('cors');
const { fileUploadMiddleware, validateFile } = require('./middleware/fileUpload.middleware');
const errorHandler = require('./middleware/errorHandler.middleware');
const analysisRoutes = require('./routes/analysis.routes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(fileUploadMiddleware);
app.use(validateFile);

// Routes
app.use('/api', analysisRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling
app.use(errorHandler);

module.exports = app;
