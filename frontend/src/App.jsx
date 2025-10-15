import { useState } from 'react';
import FileUpload from './components/Fileupload';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [currentReport, setCurrentReport] = useState(null);

  const handleAnalysisComplete = (report) => {
    setCurrentReport(report);
  };

  return (
    <div className="app">
      <header className="page-header">
        <h1>Code Reviewer</h1>
        <p className="author">By Astitva Singh 22BCE3624</p>
      </header>
      
      <main className="main-grid">
        <FileUpload onAnalysisComplete={handleAnalysisComplete} />
        <Dashboard currentReport={currentReport} />
      </main>
    </div>
  );
}

export default App;
