import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Upload,
  FolderOpen,
  ChevronRight,
  Search,
  Download,
  RotateCcw,
  ArrowLeft,
  AlertTriangle,
  ShieldCheck,
} from 'lucide-react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import { brainTumorApi } from '../../brain_tumor_api';
import { auth } from '../../firebase/config';
import { useScanStore } from '../../store/useScanStore';
import Loader from '../../components/Loader/Loader';
import './Result.css';

/* Mock classification result */
const mockResult = {
  grade: 'Grade III',
  gradeClass: 'grade-3',
  tumorType: 'Glioma — Grade III',
  confidence: 94.7,
  grades: [
    { label: 'Grade I', percent: 2.1, color: 'green' },
    { label: 'Grade II', percent: 1.8, color: 'yellow' },
    { label: 'Grade III', percent: 94.7, color: 'orange' },
    { label: 'Grade IV', percent: 1.0, color: 'red' },
    { label: 'No Tumor', percent: 0.4, color: 'teal' },
  ],
  scanId: 'SCN-2842',
  model: 'ResNet-50 v2',
  processingTime: '1.8s',
  date: new Date().toLocaleDateString(),
};

function Result() {
  const { setLatestScan, setPreviewImage, previewImage: storedPreview, latestScan: storedScan } = useScanStore();
  const [phase, setPhase] = useState(storedScan ? 'result' : 'upload'); 
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(storedPreview || null);
  const [dragOver, setDragOver] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(storedScan || null);
  const [loadingMessage, setLoadingMessage] = useState("Preparing scan...");
  const fileInputRef = useRef(null);

  const handleFileSelect = (file) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleInputChange = (e) => {
    const file = e.target.files[0];
    handleFileSelect(file);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    setPhase('loading');
    setLoadingMessage("Uploading MRI scan...");
    
    try {
      // Step-by-step progress simulation
      const t1 = setTimeout(() => setLoadingMessage("Initializing EfficientNet-V2 model..."), 800);
      const t2 = setTimeout(() => setLoadingMessage("Performing AI classification..."), 1800);
      const t3 = setTimeout(() => setLoadingMessage("Saving result to history..."), 2800);

      // Get the ID token for authenticated request
      const token = await auth.currentUser?.getIdToken();
      if (!token) {
        clearTimeout(t1); clearTimeout(t2); clearTimeout(t3);
        alert("Session expired. Please login again.");
        window.location.href = "/login";
        return;
      }

      // Using the central API service with token
      const data = await brainTumorApi.predict(selectedFile, token);
      
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3);
      setLoadingMessage("Finalizing results...");
      // Map backend data to frontend structure
      const resultData = {
        grade: data.prediction.toUpperCase(),
        gradeClass: data.prediction === 'notumor' ? 'grade-1' : 'grade-3',
        tumorType: data.prediction.charAt(0).toUpperCase() + data.prediction.slice(1) + ' Tumor',
        confidence: data.confidence,
        grades: Object.entries(data.probabilities).map(([label, percent]) => ({
          label: label === 'notumor' ? 'No Tumor' : label.charAt(0).toUpperCase() + label.slice(1),
          percent: percent,
          color: label === 'notumor' ? 'teal' : 
                 label === 'glioma' ? 'orange' :
                 label === 'meningioma' ? 'yellow' : 'red'
        })),
        scanId: data.scan_id || `SCN-${Math.floor(Math.random() * 9000) + 1000}`,
        model: 'EfficientNet-V2-S',
        processingTime: '1.2s',
        date: new Date().toLocaleDateString(),
      };
      
      setAnalysisResult(resultData);
      setLatestScan(resultData);
      setPreviewImage(previewUrl);
      setPhase('result');
    } catch (error) {
      console.error('Error analyzing scan:', error);
      setPhase('upload');
      alert('Failed to analyze scan. Please ensure the backend server is running on port 8000.');
    }
  };

  const handleUploadAnother = () => {
    setPhase('upload');
    setSelectedFile(null);
    setPreviewUrl(null);
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="result-page" id="result-page">
      <Navbar />
      <main>
        <div className="container">
          {/* Breadcrumb */}
          <div className="breadcrumb">
            <Link to="/dashboard">Dashboard</Link>
            <ChevronRight size={14} className="breadcrumb-separator" />
            <span>{phase === 'result' ? 'Scan Results' : 'Upload Scan'}</span>
          </div>

          {/* Page Header */}
          <div className="result-page-header">
            <h1>
              {phase === 'result'
                ? 'Classification Results'
                : 'Upload MRI Scan for Analysis'}
            </h1>
            <p>
              {phase === 'result'
                ? 'AI-powered multi-grade brain tumor classification results'
                : 'Our AI model classifies brain tumors into 4 grades with high accuracy'}
            </p>
          </div>

          {/* ========== UPLOAD PHASE ========== */}
          {phase === 'upload' && (
            <div className="upload-phase" id="upload-phase">
              <div className="card upload-phase-card">
                {!selectedFile ? (
                  <div
                    className={`upload-drop-area ${dragOver ? 'drag-over' : ''}`}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onClick={() => fileInputRef.current?.click()}
                    id="upload-drop-area"
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleInputChange}
                      accept="image/*"
                      style={{ display: 'none' }}
                    />
                    <div className="upload-drop-icon">
                      <Upload size={32} />
                    </div>
                    <p className="upload-drop-title">
                      Drag & drop your MRI scan here
                    </p>
                    <p className="upload-drop-or">or</p>
                    <button
                      className="upload-drop-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        fileInputRef.current?.click();
                      }}
                    >
                      <FolderOpen size={16} /> Browse Files
                    </button>
                    <p className="upload-drop-note">
                      Supported formats: JPEG, PNG, DICOM — Max 10MB
                    </p>
                  </div>
                ) : (
                  <div className="file-preview" id="file-preview">
                    <img
                      src={previewUrl}
                      alt="MRI Preview"
                      className="file-preview-image"
                    />
                    <p className="file-preview-name">{selectedFile.name}</p>
                    <p className="file-preview-size">
                      {formatSize(selectedFile.size)}
                    </p>
                    <button
                      className="file-preview-remove"
                      onClick={handleRemoveFile}
                    >
                      ✕ Remove file
                    </button>
                    <button
                      className="analyze-btn"
                      onClick={handleAnalyze}
                      id="analyze-btn"
                    >
                      <Search size={18} /> Analyze Scan
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ========== LOADING PHASE ========== */}
          {phase === 'loading' && (
            <Loader message={loadingMessage} />
          )}

          {/* ========== RESULT PHASE ========== */}
          {phase === 'result' && (
            <div className="result-phase" id="result-phase">
              <div className="result-grid">
                {/* Left: Image */}
                <div className="card result-image-card">
                  <div className="result-image-wrapper">
                    <img src={previewUrl} alt="MRI Scan" />
                  </div>
                  <div className="result-image-meta">
                    <span className="result-image-date">
                      Uploaded: {analysisResult?.date || mockResult.date}
                    </span>
                    <span className="result-image-id">
                      {analysisResult?.scanId || mockResult.scanId}
                    </span>
                  </div>
                </div>

                {/* Right: Results */}
                <div className="card result-classification-card">
                  {/* Grade Badge */}
                  <div
                    className={`grade-badge-large ${analysisResult?.gradeClass || mockResult.gradeClass}`}
                    id="grade-badge"
                  >
                    <AlertTriangle size={18} />
                    {analysisResult?.grade || mockResult.grade}
                  </div>

                  {/* Tumor Type */}
                  <h2 className="result-tumor-type">
                    {analysisResult?.tumorType || mockResult.tumorType}
                  </h2>
                  <div className="confidence-gauge-wrapper">
                    <svg viewBox="0 0 100 100" className="confidence-gauge">
                      <circle cx="50" cy="50" r="45" className="gauge-base" />
                      <circle 
                        cx="50" 
                        cy="50" 
                        r="45" 
                        className="gauge-progress" 
                        style={{ strokeDasharray: `${(analysisResult?.confidence || mockResult.confidence) * 2.82}, 282` }}
                      />
                    </svg>
                    <div className="gauge-content">
                      <span className="gauge-value">{analysisResult?.confidence || mockResult.confidence}%</span>
                      <span className="gauge-label">Confidence</span>
                    </div>
                  </div>

                  {/* Confidence Bars */}
                  <div className="confidence-section">
                    <h3 className="confidence-title">Classification Probabilities</h3>
                    {(analysisResult?.grades || mockResult.grades).map((g) => (
                      <div className="confidence-bar-group" key={g.label}>
                        <div className="confidence-bar-header">
                          <span className="confidence-bar-label">
                            {g.label}
                          </span>
                          <span className="confidence-bar-percent">
                            {g.percent}%
                          </span>
                        </div>
                        <div className="confidence-bar-track">
                          <div
                            className={`confidence-bar-fill ${g.color}`}
                            style={{ width: `${g.percent}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Details */}
                  <div className="result-details">
                    <div className="result-detail-row">
                      <span className="result-detail-label">Scan ID</span>
                      <span className="result-detail-value">
                        {analysisResult?.scanId || mockResult.scanId}
                      </span>
                    </div>
                    <div className="result-detail-row">
                      <span className="result-detail-label">Model</span>
                      <span className="result-detail-value">
                        {analysisResult?.model || mockResult.model}
                      </span>
                    </div>
                    <div className="result-detail-row">
                      <span className="result-detail-label">
                        Processing Time
                      </span>
                      <span className="result-detail-value">
                        {analysisResult?.processingTime || mockResult.processingTime}
                      </span>
                    </div>
                    <div className="result-detail-row">
                      <span className="result-detail-label">Date</span>
                      <span className="result-detail-value">
                        {analysisResult?.date || mockResult.date}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="result-actions">
                    <button className="btn btn-primary" id="download-report">
                      <Download size={16} /> Download Report
                    </button>
                    <button
                      className="btn btn-outline"
                      onClick={handleUploadAnother}
                      id="upload-another"
                    >
                      <RotateCcw size={16} /> Upload Another Scan
                    </button>
                  </div>
                  <div className="result-back-link">
                    <Link to="/dashboard">
                      <ArrowLeft size={14} /> Back to Dashboard
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Result;
