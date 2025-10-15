import { useState, useEffect } from 'react';
import { FileCode } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

const Dashboard = ({ currentReport }) => {
  const [selectedReport, setSelectedReport] = useState(null);

  useEffect(() => {
    if (currentReport) {
      setSelectedReport(currentReport);
    }
  }, [currentReport]);

  const getLanguageFromExtension = (ext) => {
    const map = {
      js: 'javascript', jsx: 'javascript', ts: 'typescript', 
      tsx: 'typescript', py: 'python', java: 'java',
      cpp: 'cpp', c: 'c', go: 'go', rb: 'ruby',
    };
    return map[ext] || 'text';
  };

  return (
    <div className="dashboard-panel">
      {selectedReport ? (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="report-container"
        >
          <div className="report-header">
            <div className="file-info-header">
              <FileCode size={24} className="file-icon-main" />
              <div>
                <h2>{selectedReport.fileName}</h2>
                <div className="report-badges">
                  <span className="badge">{selectedReport.fileExtension.toUpperCase()}</span>
                  <span className="badge">{selectedReport.codeLines} lines</span>
                  <span className="badge">{(selectedReport.codeSize / 1024).toFixed(2)} KB</span>
                </div>
              </div>
            </div>
          </div>

          <div className="report-content-scroll">
            <div className="section analysis-section">
              <h3>AI Analysis</h3>
              <div className="markdown-content">
                <ReactMarkdown>{selectedReport.analysis}</ReactMarkdown>
              </div>
            </div>

            <div className="section code-section">
              <h3>Source Code</h3>
              <SyntaxHighlighter
                language={getLanguageFromExtension(selectedReport.fileExtension)}
                style={oneDark}
                showLineNumbers
                wrapLines
                customStyle={{
                  borderRadius: '12px',
                  padding: '1.5rem',
                  fontSize: '0.85rem',
                  margin: 0,
                }}
              >
                {selectedReport.code}
              </SyntaxHighlighter>
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="empty-report">
          <FileCode size={48} className="empty-icon" />
          <h3>No Report Yet</h3>
          <p>Upload a code file to see the analysis here</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
