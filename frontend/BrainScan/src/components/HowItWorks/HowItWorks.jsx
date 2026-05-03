import { Upload, Cpu, FileCheck } from 'lucide-react';
import './HowItWorks.css';

function HowItWorks() {
  const steps = [
    {
      number: 1,
      icon: <Upload size={24} />,
      title: 'Upload MRI Scan',
      desc: 'Upload your brain MRI scan image in JPEG, PNG, or DICOM format through our secure platform.',
    },
    {
      number: 2,
      icon: <Cpu size={24} />,
      title: 'AI Analysis',
      desc: 'Our deep learning model analyzes the scan using a trained CNN to detect and classify tumors.',
    },
    {
      number: 3,
      icon: <FileCheck size={24} />,
      title: 'Get Results',
      desc: 'Receive instant classification results with confidence scores and a downloadable report.',
    },
  ];

  return (
    <section className="howitworks-section" id="how-it-works-section">
      <div className="container">
        <div className="howitworks-wrapper">
          <h2 className="howitworks-title">How It Works</h2>
          <p className="howitworks-subtitle">
            Three simple steps to classify brain tumors from MRI scans
          </p>
          <div className="howitworks-grid">
            {steps.map((step) => (
              <div className="card howitworks-card" key={step.number}>
                <div className="step-number">{step.number}</div>
                <div className="step-icon">{step.icon}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
