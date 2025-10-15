class ReportService {
  constructor() {
    this.reports = new Map();
  }

  createReport(fileName, code, analysis) {
    const report = {
      id: Date.now().toString(),
      fileName,
      fileExtension: this.getFileExtension(fileName),
      code,
      analysis,
      timestamp: new Date().toISOString(),
      codeLines: code.split('\n').length,
      codeSize: Buffer.byteLength(code, 'utf8'),
    };

    this.reports.set(report.id, report);
    return report;
  }

  getAllReports() {
    return Array.from(this.reports.values())
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }

  getReportById(id) {
    return this.reports.get(id);
  }

  deleteReport(id) {
    return this.reports.delete(id);
  }

  getFileExtension(fileName) {
    return fileName.split('.').pop().toLowerCase();
  }

  getStatistics() {
    const reports = this.getAllReports();
    const fileTypes = {};
    
    reports.forEach(report => {
      const ext = report.fileExtension;
      fileTypes[ext] = (fileTypes[ext] || 0) + 1;
    });

    return {
      totalReports: reports.length,
      fileTypes,
      totalLinesAnalyzed: reports.reduce((sum, r) => sum + r.codeLines, 0),
    };
  }
}

module.exports = new ReportService();
