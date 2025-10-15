const geminiService = require('../services/gemini.service');
const reportService = require('../services/report.service');

class AnalysisController {
  async analyzeCode(req, res, next) {
    try {
      if (!req.files || !req.files.codeFile) {
        return res.status(400).json({ 
          success: false,
          error: 'No file uploaded' 
        });
      }

      const codeFile = req.files.codeFile;
      const code = codeFile.data.toString('utf8');
      const fileName = codeFile.name;

      // Analyze code
      const analysis = await geminiService.analyzeCode(code, fileName);

      // Store report
      const report = reportService.createReport(fileName, code, analysis);

      res.json({ 
        success: true, 
        report 
      });
    } catch (error) {
      next(error);
    }
  }

  async getAllReports(req, res, next) {
    try {
      const reports = reportService.getAllReports();
      res.json({ 
        success: true, 
        data: reports 
      });
    } catch (error) {
      next(error);
    }
  }

  async getReportById(req, res, next) {
    try {
      const report = reportService.getReportById(req.params.id);
      
      if (!report) {
        return res.status(404).json({ 
          success: false,
          error: 'Report not found' 
        });
      }

      res.json({ 
        success: true, 
        data: report 
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteReport(req, res, next) {
    try {
      const deleted = reportService.deleteReport(req.params.id);
      
      if (!deleted) {
        return res.status(404).json({ 
          success: false,
          error: 'Report not found' 
        });
      }

      res.json({ 
        success: true, 
        message: 'Report deleted successfully' 
      });
    } catch (error) {
      next(error);
    }
  }

  async getStatistics(req, res, next) {
    try {
      const stats = reportService.getStatistics();
      res.json({ 
        success: true, 
        data: stats 
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AnalysisController();
