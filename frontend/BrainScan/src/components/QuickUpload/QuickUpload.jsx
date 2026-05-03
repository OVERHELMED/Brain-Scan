import { Upload, FolderOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import './QuickUpload.css';

function QuickUpload() {
  return (
    <section className="upload-section" id="quick-upload-section">
      <div className="container">
        <h2 className="upload-section-title">Quick Scan Upload</h2>
        <div className="card upload-card">
          <Link to="/upload" style={{ textDecoration: 'none' }}>
            <div className="upload-dropzone" id="upload-dropzone">
              <div className="upload-icon-wrapper">
                <Upload size={28} />
              </div>
              <p className="upload-title">Drag & drop MRI scan here</p>
              <p className="upload-or">or</p>
              <span className="upload-browse-btn">
                <FolderOpen size={16} /> Browse Files
              </span>
              <p className="upload-formats">
                Supported: JPEG, PNG, DICOM &nbsp;—&nbsp; Max 10MB
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default QuickUpload;
