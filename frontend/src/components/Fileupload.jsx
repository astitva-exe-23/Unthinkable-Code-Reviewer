import { useState, useEffect } from 'react';
import { Upload, File, X, Loader, ChevronDown, ChevronUp, Clock } from 'lucide-react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const FileUpload = ({ onAnalysisComplete }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [reports, setReports] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/reports');
      setReports(response.data.data || []);
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) setFile(selectedFile);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append('codeFile', file);

    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      
      onAnalysisComplete(response.data.report);
      setFile(null);
      fetchReports();
    } catch (error) {
      console.error('Upload error:', error);
      alert(error.response?.data?.error || 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  const handleHistoryClick = (report) => {
    onAnalysisComplete(report);
  };

  const removeFile = () => setFile(null);

  return (
    <div className="upload-section">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="upload-container"
      >
        <div className="upload-header">
          <h2>Upload Code for Analysis</h2>
          <p>Get AI-powered code review</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div
            className={`drop-zone ${dragActive ? 'active' : ''} ${file ? 'has-file' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              id="file-input"
              onChange={handleFileChange}
              accept=".js,.jsx,.ts,.tsx,.py,.java,.cpp,.c,.go,.rb,.php,.cs,.swift"
              hidden
            />
            
            <AnimatePresence mode="wait">
              {!file ? (
                <motion.label 
                  key="empty"
                  htmlFor="file-input" 
                  className="file-label"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Upload size={38} className="upload-icon" />
                  <h3>Drop your code here</h3>
                  <p>or click to browse</p>
                </motion.label>
              ) : (
                <motion.div 
                  key="file"
                  className="file-preview"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                >
                  <File size={32} className="file-icon" />
                  <div className="file-details">
                    <p className="file-name">{file.name}</p>
                    <p className="file-size">{(file.size / 1024).toFixed(2)} KB</p>
                  </div>
                  {!loading && (
                    <button type="button" onClick={removeFile} className="remove-btn">
                      <X size={18} />
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button 
            type="submit" 
            disabled={!file || loading} 
            className="submit-btn"
          >
            {loading ? (
              <>
                <Loader className="spin" size={16} />
                Analyzing...
              </>
            ) : (
              'Start Analysis'
            )}
          </button>
        </form>
      </motion.div>

      {/* History Section */}
      {reports.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="history-container"
        >
          <button 
            className="history-toggle-btn"
            onClick={() => setShowHistory(!showHistory)}
          >
            <Clock size={16} />
            <span>Previous Reports ({reports.length})</span>
            {showHistory ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          <AnimatePresence>
            {showHistory && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="history-dropdown"
              >
                {reports.map((report) => (
                  <div
                    key={report.id}
                    className="history-dropdown-item"
                    onClick={() => handleHistoryClick(report)}
                  >
                    <File size={16} className="history-file-icon" />
                    <div className="history-item-details">
                      <span className="history-item-name">{report.fileName}</span>
                      <span className="history-item-date">
                        {new Date(report.timestamp).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

export default FileUpload;
