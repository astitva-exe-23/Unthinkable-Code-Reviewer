const express = require('express');
const router = express.Router();
const analysisController = require('../controllers/analysis.controller');

router.post('/analyze', analysisController.analyzeCode.bind(analysisController));
router.get('/reports', analysisController.getAllReports.bind(analysisController));
router.get('/reports/:id', analysisController.getReportById.bind(analysisController));
router.delete('/reports/:id', analysisController.deleteReport.bind(analysisController));
router.get('/statistics', analysisController.getStatistics.bind(analysisController));

module.exports = router;
